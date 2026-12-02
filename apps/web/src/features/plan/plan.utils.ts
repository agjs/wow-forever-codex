import type { EndgameGoal, EndgamePhase } from "@codex/guide-data";

export type Ticks = Readonly<Record<string, boolean>>;

export interface Progress {
  readonly done: number;
  readonly total: number;
}

export const countDone = (goals: readonly EndgameGoal[], ticks: Ticks): Progress => ({
  done: goals.filter((goal) => ticks[goal.id] === true).length,
  total: goals.length,
});

export const allGoals = (phases: readonly EndgamePhase[]): EndgameGoal[] => phases.flatMap((phase) => phase.goals);

/** The phase to work on now: the first one with a goal left (none when everything is ticked). */
export const currentPhase = (phases: readonly EndgamePhase[], ticks: Ticks): EndgamePhase | undefined =>
  phases.find((phase) => phase.goals.some((goal) => ticks[goal.id] !== true));
