import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CycleGrid } from "../../../features/weekly-review/cycle-grid";
import { getWeek, getWeekOverview } from "../../../features/weekly-review/reviews";
import { WeekChart } from "../../../features/weekly-review/week-chart";

type Props = { params: Promise<{ week: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getWeekOverview().map(({ number }) => ({ week: String(number) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const week = getWeek((await params).week);
  return { title: week ? `Week ${week.number}` : "Week not found" };
}

export default async function WeekPage({ params }: Props) {
  const week = getWeek((await params).week);
  if (!week) notFound();
  const weeks = getWeekOverview();
  const reviewed = week.status === "reviewed";
  const daysLogged = reviewed ? week.checkIns.filter(({ ratings }) => ratings !== null).length : 0;

  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Cycle overview</Link><span aria-hidden="true">/</span><span aria-current="page">Week {week.number}</span>
      </nav>
      <section className="hero week-hero">
        <div className="hero-copy">
          <p className="eyebrow">Weekly {reviewed ? "review" : "plan"}</p>
          <h1>Week {week.number}</h1>
          <p className="hero-intro">{week.dateRange}{reviewed ? ` · ${daysLogged} of 7 check-ins logged` : " · Goals for the week"}</p>
        </div>
        <span className="badge hero-badge">{reviewed ? "Reviewed" : "Planned"}</span>
      </section>
      {reviewed ? (
        <>
          <div className="detail-grid">
            <WeekChart checkIns={week.checkIns} />
            <section className="panel focus-panel">
              <p className="eyebrow">Next week</p>
              <h2>Carry forward</h2>
              <p className="focus-copy">{week.focus}</p>
            </section>
          </div>
          <div className="detail-grid">
            <section className="panel">
              <h2>Commitments</h2>
              <ul className="structured-list">
                {week.tasks.map((task) => (
                  <li key={task.title}><div><p className="small-label">{task.area}</p>{task.title}</div><span className={`badge ${task.status === "Done" ? "reviewed-badge" : "planned-badge"}`}>{task.status}</span></li>
                ))}
              </ul>
            </section>
            <section className="panel">
              <h2>Habits</h2>
              <ul className="structured-list habit-list">
                {week.habits.map((habit) => (
                  <li key={habit.label}><span>{habit.label}</span><span className="tabular" aria-label={`${habit.completed} days of ${habit.goal} goal`}>{habit.completed} / {habit.goal}</span></li>
                ))}
              </ul>
            </section>
          </div>
        </>
      ) : null}
      <section className="panel">
        <h2>Planned goals</h2>
        <ul className="goal-list">{week.goals.map((goal) => <li key={goal}>{goal}</li>)}</ul>
      </section>
      <CycleGrid weeks={weeks} current={week.number} />
    </>
  );
}
