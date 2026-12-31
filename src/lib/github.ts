import type { ContributionDay } from "@/components/ui/contribution-skyline";

// Public, keyless API that scrapes the GitHub contribution graph.
// (The old github-contributions-api.deno.dev endpoint went offline and returns 404.)
const API = "https://github-contributions-api.jogruber.de/v4";

export async function getGithubContributions(username: string): Promise<ContributionDay[] | null> {
  try {
    const res = await fetch(`${API}/${encodeURIComponent(username)}?y=last`, {
      next: { revalidate: 60 * 60 * 6 },
    });
    if (!res.ok) {
      console.error(`[github] contributions request failed: ${res.status}`);
      return null;
    }
    const json = (await res.json()) as { contributions?: { date: string; count: number }[] };
    return json.contributions?.map(({ date, count }) => ({ date, count })) ?? null;
  } catch (error) {
    console.error("[github] contributions request errored", error);
    return null;
  }
}
