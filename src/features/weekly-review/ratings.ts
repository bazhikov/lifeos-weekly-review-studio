export const metrics = ["work", "mood", "training", "social"] as const;
export type Metric = (typeof metrics)[number];
export type Ratings = Readonly<Record<Metric, number>>;

export function summarizeRatings(ratings: ReadonlyArray<number | null>) {
  const observed = ratings.filter((value) => value !== null);
  return {
    average: observed.length === 0 ? null : observed.reduce((sum, value) => sum + value, 0) / observed.length,
    ratedDays: observed.length,
  };
}
