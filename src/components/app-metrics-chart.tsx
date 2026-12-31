"use client";

import Image from "next/image";
import { useMemo } from "react";

import { ScrubCard, type ScrubMetric } from "@/components/metrics/scrub-card";
import type { AppChart, AppMetrics } from "@/lib/revenuecat";

const MONTH = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });
const SHORT = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });
const count = new Intl.NumberFormat("en");
const usd = new Intl.NumberFormat("en", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/** Headline per metric: new users in the last full month, active users this
 * month so far (a count that only grows), revenue in total since launch. */
function toMetric(chart: AppChart): ScrubMetric | null {
  const points = chart.points;
  if (points.length === 0) return null;
  const money = chart.unit === "$";
  const format = (n: number) => (money ? usd.format(n) : count.format(Math.round(n)));
  const base = { id: chart.id, points, format, noun: chart.label };

  if (chart.id === "revenue") {
    return {
      ...base,
      label: "Revenue",
      value: points.reduce((sum, p) => sum + p.value, 0),
      caption: `Total revenue since ${SHORT.format(points[0].date)}`,
    };
  }
  if (chart.kind === "stock") {
    const latest = points[points.length - 1];
    return {
      ...base,
      label: "Active",
      value: latest.value,
      caption: `${chart.label} in ${MONTH.format(latest.date)}${latest.incomplete ? " so far" : ""}`,
    };
  }
  const full = points.filter((p) => !p.incomplete).at(-1) ?? points[points.length - 1];
  return {
    ...base,
    label: chart.id === "customers_new" ? "New" : chart.label,
    value: full.value,
    caption: `${chart.label} in ${MONTH.format(full.date)}`,
  };
}

export function AppMetricsChart({
  metrics,
  fallbackIcon,
}: {
  metrics: AppMetrics;
  fallbackIcon?: string;
}) {
  const { app, monthly } = metrics;
  const items = useMemo(() => monthly.map(toMetric).filter((m): m is ScrubMetric => !!m), [monthly]);
  if (items.length === 0) return null;

  const icon = app.iconUrl ?? fallbackIcon;
  return (
    <ScrubCard
      name={app.name}
      subtitle="Live from RevenueCat"
      metrics={items}
      defaultMetric={items.some((m) => m.id === "customers_new") ? "customers_new" : undefined}
      icon={
        icon && (
          <Image
            src={icon}
            alt=""
            width={36}
            height={36}
            unoptimized={icon.startsWith("http")}
            className="gm-icon"
          />
        )
      }
    />
  );
}
