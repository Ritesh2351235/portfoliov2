// Server-only: reads a RevenueCat v2 *secret* key from the environment.
// Never import this from a client component.

const API = "https://api.revenuecat.com/v2";
const REVALIDATE_SECONDS = 60 * 60; // refresh at most hourly; Charts API allows 25 req/min
const RANGE_DAYS = 365;
const MONTHS = 24; // monthly history to ask for; leading empty months are trimmed

// "flow" metrics add up over a period (sum); "stock" metrics are a level at a point in time (latest).
type ChartDef = { id: string; label: string; kind: MetricKind };

// Daily series (the hero's "N active users right now" reads customers_active here)
const DAILY: ChartDef[] = [{ id: "customers_active", label: "Active users", kind: "stock" }];

// Monthly series for the traction card, in switcher order. Revenue is gross, in USD.
const MONTHLY: ChartDef[] = [
  { id: "customers_new", label: "New users", kind: "flow" },
  { id: "customers_active", label: "Active users", kind: "stock" },
  { id: "revenue", label: "Revenue", kind: "flow" },
];

export type MetricKind = "flow" | "stock";
export type Resolution = "day" | "month";
export type ChartPoint = { date: number; value: number; incomplete: boolean };

export type AppChart = {
  id: string;
  label: string;
  kind: MetricKind;
  unit: string;
  resolution: Resolution;
  /** One point per day or month (labelled by its first day), oldest first */
  points: ChartPoint[];
};

export type AppMetrics = {
  app: { name: string; iconUrl: string | null };
  /** Daily series */
  charts: AppChart[];
  /** Monthly series, starting at the first month with data */
  monthly: AppChart[];
};

type RawChart = {
  yaxis?: string;
  measures?: { display_name?: string; unit?: string }[];
  values?: { cohort: number; measure?: number; segment?: number; value: number; incomplete?: boolean }[];
};

type RawProject = { id: string; name: string; icon_url_large?: string | null; icon_url?: string | null };

function apiKey() {
  return process.env.REVENUE_CAT_API_KEY ?? process.env.REVENUECAT_API_KEY;
}

async function rc<T>(path: string): Promise<T | null> {
  const key = apiKey();
  if (!key) return null;
  try {
    const res = await fetch(`${API}${path}`, {
      headers: { Authorization: `Bearer ${key}` },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) {
      console.error(`[revenuecat] ${path.split("?")[0]} failed: ${res.status}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (error) {
    console.error(`[revenuecat] ${path.split("?")[0]} errored`, error);
    return null;
  }
}

async function getProject(): Promise<RawProject | null> {
  const list = await rc<{ items?: RawProject[] }>("/projects?limit=20");
  const items = list?.items ?? [];
  const wanted = process.env.REVENUECAT_PROJECT_ID;
  return (wanted ? items.find((p) => p.id === wanted) : items[0]) ?? null;
}

const isoDate = (d: Date) => d.toISOString().slice(0, 10);

async function fetchChart(
  projectId: string,
  chart: ChartDef,
  start: string,
  end: string,
  resolution: Resolution
): Promise<AppChart | null> {
  const raw = await rc<RawChart>(
    `/projects/${encodeURIComponent(projectId)}/charts/${chart.id}?start_date=${start}&end_date=${end}&resolution=${resolution}`
  );
  if (!raw?.values?.length) return null;

  // Measure 0 is the chart's primary metric; ignore segmented rows
  const points = raw.values
    .filter((v) => (v.measure ?? 0) === 0 && v.segment === undefined)
    .map((v) => ({
      // cohort is a Unix timestamp; accept seconds or milliseconds
      date: v.cohort < 1e12 ? v.cohort * 1000 : v.cohort,
      value: v.value,
      incomplete: !!v.incomplete,
    }))
    .sort((a, b) => a.date - b.date);
  if (!points.some((p) => p.value > 0)) return null;

  return {
    id: chart.id,
    label: chart.label,
    kind: chart.kind,
    unit: raw.measures?.[0]?.unit ?? raw.yaxis ?? "",
    resolution,
    points,
  };
}

export async function getAppMetrics(): Promise<AppMetrics | null> {
  if (!apiKey()) return null;
  const project = await getProject();
  if (!project) return null;

  const end = new Date();
  const start = new Date(end.getTime() - RANGE_DAYS * 24 * 60 * 60 * 1000);
  const monthStart = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() - (MONTHS - 1), 1));
  const present = (c: AppChart | null): c is AppChart => !!c;
  const [charts, monthly] = await Promise.all([
    Promise.all(DAILY.map((c) => fetchChart(project.id, c, isoDate(start), isoDate(end), "day"))).then((cs) =>
      cs.filter(present)
    ),
    Promise.all(MONTHLY.map((c) => fetchChart(project.id, c, isoDate(monthStart), isoDate(end), "month"))).then(
      (cs) => cs.filter(present)
    ),
  ]);
  if (charts.length === 0 && monthly.length === 0) return null;

  // Monthly history starts at launch, the first month any flow (new users,
  // revenue) moved; a flow's zero after that is a real reading. A level
  // (active users) starts where RevenueCat began measuring it: its earlier
  // zeros are months it never tracked, not months with nobody active.
  const firstLive = (c: AppChart) => c.points.find((p) => p.value > 0)?.date ?? Infinity;
  const launch = Math.min(...monthly.filter((c) => c.kind === "flow").map(firstLive));
  for (const c of monthly) {
    const from = c.kind === "flow" ? launch : firstLive(c);
    c.points = c.points.filter((p) => p.date >= from);
  }

  return {
    app: { name: project.name, iconUrl: project.icon_url_large ?? project.icon_url ?? null },
    charts,
    monthly,
  };
}
