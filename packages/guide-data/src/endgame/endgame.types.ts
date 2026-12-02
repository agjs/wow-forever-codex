// Forever Codex guide data. The website and the addon are both built from this package.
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
  /** The quest this goal is. The addon ticks the goal when you have completed it. */
  readonly questId?: number;
  /** The profession skill this goal reaches. The addon ticks the goal when you have it. */
  readonly skill?: SkillTarget;
}

export interface SkillTarget {
  readonly name: string;
  readonly rank: number;
}

/** A class's dungeon set upgrade (Feralheart for a druid): its own page with a quest chain to tick off. */
export interface TierSet {
  /** Sidebar title, for example "Feralheart set". */
  readonly title: string;
  readonly icon: string;
  /** Page heading and description for search engines. */
  readonly heading: string;
  readonly description: string;
  /** The paragraph under the page heading. */
  readonly lead: string;
  readonly plan: EndgamePlan;
}

/** Where every point of Defense comes from at level 60, and how far gear before raids can take it. */
export interface DefensePlan {
  /** Defense of a level 60 character with no gear. */
  readonly base: number;
  /** Defense at which a raid boss can no longer land a critical hit. */
  readonly cap: number;
  readonly intro: string;
  /** The pieces of the pre-raid gear list that carry Defense. */
  readonly gear: readonly DefenseSource[];
  /** The enchants to put on that gear. */
  readonly enchants: readonly DefenseSource[];
  /** `base` plus `gear` plus `enchants`. */
  readonly standardTotal: number;
  /** Swaps that trade other stats for more Defense. `defense` is what each one adds on top. */
  readonly extras: readonly DefenseSource[];
  /** `standardTotal` plus every extra. */
  readonly maxTotal: number;
  readonly verdict: string;
}

export interface DefenseSource {
  readonly slot: string;
  readonly name: string;
  readonly defense: number;
  /** How to get it: materials, who makes it, or what it replaces. */
  readonly how: string;
  readonly itemId?: number;
}
