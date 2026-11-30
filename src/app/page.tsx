import Link from "next/link";
import { CycleGrid } from "../features/weekly-review/cycle-grid";
import { getWeek, getWeekOverview } from "../features/weekly-review/reviews";

export default function Home() {
  const weeks = getWeekOverview();
  const latest = getWeek("3");
  const reviewed = weeks.filter((week) => week.status === "reviewed").length;

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">LifeOS / Preview exercise</p>
          <h1>Cycle overview</h1>
          <p className="hero-intro">See what you planned, what you did, and what to carry into the next week.</p>
          <Link className="button button-light" href="/weeks/3">Open latest review</Link>
        </div>
        <div className="hero-aside">
          <p className="eyebrow">Cycle progress</p>
          <p className="count">{reviewed}<span> / {weeks.length} weeks</span></p>
          <progress className="progress" aria-label="Weeks reviewed" value={reviewed} max={weeks.length} />
          <p className="hero-note">Oct 4 – Dec 26, 2026</p>
        </div>
      </section>
      {latest?.status === "reviewed" && (
        <section className="panel focus-strip" aria-label="Latest review focus">
          <div><p className="eyebrow">Week 3 / Next focus</p><p className="focus-copy">{latest.focus}</p></div>
          <Link className="text-link" href="/weeks/3">View week 3</Link>
        </section>
      )}
      <CycleGrid weeks={weeks} />
    </>
  );
}
