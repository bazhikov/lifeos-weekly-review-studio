// Fictional demonstration data. Sunday through Saturday; null means no check-in.
export const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
type RatingRow = readonly [number, number, number, number] | null;

export const habits = [
  { id: "read", label: "Read for 20 minutes", goal: 5 },
  { id: "journal", label: "Evening journal", goal: 7 },
  { id: "move", label: "Move for 30 minutes", goal: 5 },
  { id: "learn", label: "Study for 25 minutes", goal: 4 },
] as const;

type HabitId = (typeof habits)[number]["id"];
export type Task = { area: "Work" | "Training" | "Learning"; title: string; status: "Done" | "Rolled over" };
type ReviewFixture = {
  focus: string;
  ratings: readonly RatingRow[];
  tasks: readonly Task[];
  completed: Readonly<Record<HabitId, readonly number[]>>;
};

export const plan = [
  ["Inventory recurring alerts", "Schedule two easy runs", "Start the OpenTelemetry course"],
  ["Draft an incident review template", "Add a strength session", "Instrument a sample service"],
  ["Validate alert thresholds in staging", "Run an easy 5K", "Trace a request across two services"],
  ["Publish an alert review checklist", "Keep two easy sessions", "Compare sampling strategies"],
  ["Prototype a self-service deployment", "Add a weekly mobility block", "Study Kubernetes probes"],
  ["Review developer feedback on previews", "Hold a lighter training week", "Build a reproducible practice lab"],
  ["Run a deployment rollback drill", "Try a short interval session", "Review Linux networking basics"],
  ["Collect evidence from a release", "Keep three short sessions", "Set up an agent evaluation dataset"],
  ["Review an incident runbook with a peer", "Test a comfortable 5K pace", "Compare two evaluation rubrics"],
  ["Automate a recurring release check", "Maintain the strength routine", "Write up lessons from the lab"],
  ["Document the deployment handover", "Review recovery and rest days", "Revisit the hardest course exercises"],
  ["Review the cycle and choose the next priority", "Plan the next training block", "Publish a learning retrospective"],
] as const;

export const reviewFixtures: Readonly<Partial<Record<number, ReviewFixture>>> = {
  1: {
    focus: "Turn the alert inventory into a concise incident review template.",
    tasks: [
      { area: "Work", title: "Inventory recurring alerts", status: "Done" },
      { area: "Work", title: "Add runbook links to noisy alerts", status: "Rolled over" },
      { area: "Training", title: "Complete two easy runs", status: "Done" },
      { area: "Learning", title: "Start the OpenTelemetry course", status: "Done" },
    ],
    ratings: [[6, 7, 4, 7], [8, 7, 6, 6], [7, 6, 7, 5], null, [7, 8, 6, 6], [8, 7, 8, 7], [5, 8, 7, 8]],
    completed: { read: [0, 1, 2, 4, 6], journal: [0, 1, 2, 4, 5, 6], move: [0, 2, 4, 5, 6], learn: [1, 2, 4] },
  },
  2: {
    focus: "Use staging traffic to check thresholds before updating the alerting baseline.",
    tasks: [
      { area: "Work", title: "Draft an incident review template", status: "Done" },
      { area: "Work", title: "Add runbook links to noisy alerts", status: "Done" },
      { area: "Training", title: "Add a strength session", status: "Done" },
      { area: "Learning", title: "Instrument a sample service", status: "Done" },
    ],
    ratings: [[6, 8, 6, 7], [8, 7, 7, 6], [8, 7, 6, 6], [7, 7, 7, 5], [8, 6, 5, 6], [9, 8, 8, 6], [6, 8, 7, 8]],
    completed: { read: [0, 1, 3, 4, 5, 6], journal: [0, 1, 2, 3, 4, 5, 6], move: [0, 2, 3, 5, 6], learn: [1, 2, 3, 5] },
  },
  3: {
    focus: "Publish the alert review checklist and use it in a team walkthrough.",
    tasks: [
      { area: "Work", title: "Validate alert thresholds in staging", status: "Done" },
      { area: "Work", title: "Publish the alert review checklist", status: "Rolled over" },
      { area: "Training", title: "Run an easy 5K", status: "Done" },
      { area: "Learning", title: "Trace a request across two services", status: "Done" },
    ],
    ratings: [[6, 7, 7, 8], [9, 8, 7, 6], [7, 6, 5, 5], [8, 8, 8, 6], null, [9, 8, 7, 7], [6, 8, 8, 9]],
    completed: { read: [0, 1, 3, 5, 6], journal: [0, 1, 2, 3, 5, 6], move: [0, 1, 3, 5, 6], learn: [1, 2, 3, 5] },
  },
};
