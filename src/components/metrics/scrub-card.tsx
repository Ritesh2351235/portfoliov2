"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

import { Chart, chartPoints } from "../stageshow/kit/chart";
import { Roll } from "../stageshow/kit/motion/Roll";
import "./scrub-card.css";

// One number, the rest quiet. The headline is the readout: point at a month
// (or touch it, or arrow through it) and the value and its label roll to that
// month, a hairline and a dot marking it on the line. Let go and it returns
// to the metric's headline. A quiet switch picks the metric.

export type ScrubPoint = { date: number; value: number; incomplete?: boolean };

export type ScrubMetric = {
  id: string;
  /** Switch text, e.g. "Revenue" */
  label: string;
  /** Monthly points, oldest first, each dated to its month's first day (UTC) */
  points: ScrubPoint[];
  /** Headline at rest, and what it is ("New users in October 2026") */
  value: number | null;
  caption: string;
  /** How a value reads ("$622", "1,284") */
  format: (n: number) => string;
  /** What a scrubbed month's value is ("New users", "Revenue") */
  noun: string;
};

const PLOT_H = 128;
const MONTH = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });
const AXIS = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

function nearest(xs: { x: number }[], x: number) {
  let near = 0;
  for (let i = 1; i < xs.length; i++) if (Math.abs(xs[i].x - x) < Math.abs(xs[near].x - x)) near = i;
  return near;
}

const monthKey = (t: number) => {
  const d = new Date(t);
  return d.getUTCFullYear() * 12 + d.getUTCMonth();
};
const monthDate = (k: number) => Date.UTC(Math.floor(k / 12), k % 12, 1);

export function ScrubCard({
  name,
  subtitle,
  icon,
  metrics,
  defaultMetric,
  width: fixedWidth,
  scrubAt,
  className,
}: {
  name: string;
  subtitle: string;
  icon?: ReactNode;
  metrics: ScrubMetric[];
  defaultMetric?: string;
  /** Plot width in px; measured from the card when left out */
  width?: number;
  /** Drives the scrub from outside (0 to 1 across the plot), for a filmed demo */
  scrubAt?: number | null;
  className?: string;
}) {
  const [metricId, setMetricId] = useState(defaultMetric ?? metrics[0]?.id);
  const metric = metrics.find((m) => m.id === metricId) ?? metrics[0];
  const plotRef = useRef<HTMLDivElement>(null);
  const [measured, setMeasured] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  // Pointer x in plot pixels, and the month nearest it
  const [scrub, setScrub] = useState<{ x: number; i: number } | null>(null);

  const w = fixedWidth ?? measured;

  useLayoutEffect(() => {
    if (fixedWidth) return;
    const el = plotRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setMeasured(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [fixedWidth]);

  // Grow in the first time the card scrolls into view
  useEffect(() => {
    const el = plotRef.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView]);

  // Every metric sits on one month grid, so a month keeps its column whichever
  // metric is showing; a metric that started later leaves the months before
  // it empty rather than drawing zeros it never measured
  const keys = metrics.flatMap((m) => m.points.map((p) => monthKey(p.date)));
  const first = keys.length ? Math.min(...keys) : 0;
  const last = keys.length ? Math.max(...keys) : 0;
  const slots = last - first + 1;

  const points = metric?.points ?? [];
  const lead = points.length ? monthKey(points[0].date) - first : 0;
  const slotW = w ? w / slots : 0;
  // Each month's point sits at the center of its slot, so months line up across
  // metrics. The kit insets a line by 4px for its end dot; the chart is offset to match
  const DOT_PAD = 4;
  const chartW = Math.max(DOT_PAD * 2, slotW * (points.length - 1) + DOT_PAD * 2);
  const left = (lead + 0.5) * slotW - DOT_PAD;
  const data = points.map((p) => p.value);
  const canScrub = !!w && points.length > 0;
  const pts = canScrub
    ? chartPoints({ data, kind: "line", width: chartW, height: PLOT_H }).map((p) => ({ ...p, x: p.x + left }))
    : [];

  const at = (x: number) => {
    const cx = Math.max(0, Math.min(w ?? 0, x));
    return { x: cx, i: nearest(pts, cx) };
  };

  // Outside control (the filmed demo) wins over the pointer
  const active = scrubAt === undefined ? scrub : scrubAt === null || !canScrub ? null : at(scrubAt * w!);

  if (!metric) return null;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!canScrub) return;
    const r = e.currentTarget.getBoundingClientRect();
    setScrub(at(e.clientX - r.left));
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!canScrub) return;
    if (e.key === "Escape") return setScrub(null);
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const end = points.length - 1;
    const i = e.key === "Home" ? 0 : e.key === "End" ? end : Math.max(0, Math.min(end, (scrub?.i ?? end) + step));
    setScrub({ x: pts[i].x, i });
  };

  const point = active ? points[active.i] : null;
  const value = point ? point.value : metric.value;
  const label = point
    ? `${metric.noun} in ${MONTH.format(point.date)}${point.incomplete ? " so far" : ""}`
    : metric.caption;

  return (
    <div className={`gm${className ? ` ${className}` : ""}`}>
      <div className="gm-head">
        <div className="gm-app">
          {icon}
          <div className="gm-titles">
            <p className="gm-name">{name}</p>
            <p className="gm-sub">{subtitle}</p>
          </div>
        </div>
        {metrics.length > 1 && (
          <div role="radiogroup" aria-label="Metric" className="gm-switch">
            {metrics.map((m) => (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={m.id === metric.id}
                onClick={() => {
                  setMetricId(m.id);
                  setScrub(null);
                }}
                className="gm-range"
              >
                {m.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="gm-headline">
        <div className="gm-value">
          <Roll stagger={25}>{value === null ? "—" : metric.format(value)}</Roll>
        </div>
        <div className="gm-caption">
          <Roll variant="fade">{label}</Roll>
        </div>
        <span className="gm-sr" aria-live="polite">
          {point ? `${label}: ${value === null ? "no data" : metric.format(value)}` : ""}
        </span>
      </div>

      <div
        ref={plotRef}
        className="gm-plot"
        style={{ height: PLOT_H }}
        tabIndex={canScrub ? 0 : -1}
        role="img"
        aria-label={`${metric.caption}: ${
          metric.value === null ? "no data" : metric.format(metric.value)
        }. Use the arrow keys to read each month.`}
        onPointerMove={onMove}
        onPointerDown={onMove}
        onPointerLeave={() => setScrub(null)}
        onPointerCancel={() => setScrub(null)}
        onKeyDown={onKey}
        onBlur={() => setScrub(null)}
      >
        {w && points.length > 0 && (
          <div className="gm-line" style={{ left }}>
            <Chart
              key={metric.id}
              kind="line"
              data={data}
              width={chartW}
              height={PLOT_H}
              show={inView || fixedWidth !== undefined}
            />
          </div>
        )}
        {active && pts[active.i] && (
          <>
            <span className="gm-hair" aria-hidden style={{ left: pts[active.i].x }} />
            <span className="gm-dot" aria-hidden style={{ left: pts[active.i].x, top: pts[active.i].y }} />
          </>
        )}
        {lead > 0 && points.length > 0 && (
          <span className="gm-note" style={{ width: lead * slotW }}>
            Tracked from {AXIS.format(points[0].date)}
          </span>
        )}
        <span className="gm-base" aria-hidden />
      </div>
      {keys.length > 0 && (
        <div className="gm-axis">
          <span>{AXIS.format(monthDate(first))}</span>
          <span>{AXIS.format(monthDate(last))}</span>
        </div>
      )}
    </div>
  );
}
