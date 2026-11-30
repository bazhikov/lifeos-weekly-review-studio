import Link from "next/link";
import type { Week } from "./reviews";

export function CycleGrid({ weeks, current }: { weeks: readonly Week[]; current?: number }) {
  return (
    <section className="cycle" aria-labelledby="cycle-title">
      <div className="section-heading">
        <h2 id="cycle-title">12-week plan</h2>
        <p>Select a week to see its review or plan.</p>
      </div>
      <ul className="cycle-grid">
        {weeks.map((week) => (
          <li key={week.number}>
            <Link className="cycle-card" aria-current={current === week.number ? "page" : undefined} href={`/weeks/${week.number}`}>
              <span className="cycle-card-title">Week {week.number}</span>
              <span className="date-label">{week.dateRange}</span>
              <span className={`badge ${week.status === "reviewed" ? "reviewed-badge" : "planned-badge"}`}>
                {week.status === "reviewed" ? "Reviewed" : "Planned"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
