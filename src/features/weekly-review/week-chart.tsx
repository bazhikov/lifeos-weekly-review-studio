"use client";

import { useState } from "react";
import { metrics, summarizeRatings, type Metric } from "./ratings";
import type { CheckIn } from "./reviews";

const metricLabels: Record<Metric, string> = { work: "Work", mood: "Mood", training: "Training", social: "Social" };

export function WeekChart({ checkIns }: { checkIns: readonly CheckIn[] }) {
  const [metric, setMetric] = useState<Metric>("work");
  const values = checkIns.map(({ ratings }) => ratings?.[metric] ?? null);
  const { average, ratedDays } = summarizeRatings(values);

  return (
    <section className="panel chart-panel" aria-labelledby="chart-heading">
      <div className="section-heading">
        <h2 id="chart-heading">Daily ratings</h2><p>Self-reported scores from 0 to 10</p>
      </div>
      <fieldset className="metric-filter">
        <legend className="sr-only">Select a metric</legend>
        {metrics.map((item) => (
          <label className="metric-choice" key={item}>
            <input type="radio" name="rating-metric" value={item} checked={metric === item} onChange={() => setMetric(item)} />
            <span>{metricLabels[item]}</span>
          </label>
        ))}
      </fieldset>
      <p className="chart-average" aria-live="polite">
        <strong>{average === null ? "—" : average.toFixed(1)}</strong> / 10 <span>{ratedDays} of {checkIns.length} days rated</span>
      </p>
      <ul className="chart" aria-label={`${metricLabels[metric]} ratings by day`}>
        {checkIns.map(({ day }, index) => {
          const value = values[index];
          return (
            <li key={day}>
              <span className="bar-track" aria-hidden="true">
                {value === null ? <span className="bar-missing" /> : <span className="bar" style={{ height: `max(2px, ${value * 10}%)` }} />}
              </span>
              <span className="bar-day">{day}</span>
              <span className="bar-value">{value === null ? <><span aria-hidden="true">—</span><span className="sr-only">No check-in</span></> : value}</span>
            </li>
          );
        })}
      </ul>
      <p className="date-label">Dashed bars mark missing check-ins. Missing days are excluded from the average.</p>
    </section>
  );
}
