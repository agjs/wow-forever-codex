// Bear Tank Codex guide data. The website and the addon are both built from this package.
import type { Source } from "../common/index.ts";

/** The level 60 plan: phases in the order to work on them, each a list of goals to tick off. */
export interface EndgamePlan {
  readonly phases: readonly EndgamePhase[];
  readonly sources: readonly Source[];
}

export interface EndgamePhase {
  readonly key: string;
  readonly title: string;
  /** Why this phase comes now and what to focus on. */
  readonly focus: string;
  readonly goals: readonly EndgameGoal[];
}

export interface EndgameGoal {
  /** Stable id: saved ticks are keyed by it, so never rename one. */
  readonly id: string;
  /** The action, as one short sentence. */
  readonly text: string;
  /** Where to go and what to do there. */
  readonly detail: string;
  /** The item this goal gives. The addon ticks the goal when you wear it. */
  readonly itemId?: number;
  /** The profession skill this goal reaches. The addon ticks the goal when you have it. */
  readonly skill?: SkillTarget;
}

export interface SkillTarget {
  readonly name: string;
  readonly rank: number;
}
