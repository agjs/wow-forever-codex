// Forever Codex guide data. The website and the addon are both built from this package.
import type { ItemConfidence, LevelRange } from "../common/index.ts";

/** One stop on the leveling route. The shared steps hold only what is true for any Horde character. */
export interface RouteStep {
  readonly levels: LevelRange;
  readonly zones: string;
  readonly hub: string;
  /** How to get to the hub. Missing when the shared step does not say it. */
  readonly how?: string;
  readonly notes: string;
  readonly changedInForever: boolean;
  readonly foreverNote?: string;
}

/** Class-only text for one route step, added after the shared text. Keyed by the step's levels, e.g. "13-16". */
export interface RouteStepNotes {
  readonly how?: string;
  readonly notes?: string;
  readonly foreverNote?: string;
}

export interface Checkpoint {
  readonly levels: LevelRange;
  readonly title: string;
  readonly where: string;
  readonly talents: string;
  readonly train: string;
  readonly items: readonly CheckpointItem[];
  readonly tips: readonly string[];
  readonly doneWhen: string;
}

export interface CheckpointItem {
  readonly name: string;
  readonly itemId: number;
  readonly source: string;
  readonly confidence: ItemConfidence;
}

export interface Ability {
  readonly level: number;
  readonly name: string;
  readonly text: string;
  readonly kind: string;
}

/** A big moment on the way to 60, shown as "coming up" on the Today page. */
export interface Milestone {
  readonly level: number;
  readonly title: string;
  readonly icon: string;
  readonly text: string;
}
