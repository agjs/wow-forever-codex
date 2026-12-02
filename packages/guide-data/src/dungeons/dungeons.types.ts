// Forever Codex guide data. The website and the addon are both built from this package.
import type { LevelRange } from "../common/index.ts";

export interface Dungeon {
  readonly key: string;
  readonly name: string;
  readonly levels: LevelRange;
  readonly where: string;
  readonly route: readonly string[];
  readonly bosses: readonly Boss[];
  readonly dangers: readonly string[];
  readonly questNotes: readonly string[];
  readonly foreverNote: string;
  readonly confidence: "medium" | "low";
  readonly levelNote?: string;
  readonly loot?: readonly string[];
}

export interface Boss {
  readonly name: string;
  readonly abilities: readonly string[];
  /** Advice for the tank. Shown only when the class's role is "tank". Empty when the shared guide has none. */
  readonly tank: string;
}

/** Text for one dungeon that only some classes get. Added to the shared guide by `classDungeonGuide`. */
export interface DungeonNotes {
  /** Extra text for a route step, keyed by the step's number ("1" for the first step), added after the shared text. */
  readonly route?: Readonly<Record<string, string>>;
  /** Extra dangers, listed after the shared ones. */
  readonly dangers?: readonly string[];
  /** Extra tank advice per boss name, added after the shared tank advice. Shown only to tanks. */
  readonly tank?: Readonly<Record<string, string>>;
}

export interface DungeonQuestList {
  readonly key: string;
  readonly name: string;
  readonly levels: LevelRange;
  readonly guideId: number;
  readonly newInForever?: boolean;
  readonly quests: readonly DungeonQuest[];
}

export interface DungeonQuest {
  readonly id: number;
  readonly name: string;
  readonly faction: "horde" | "both";
  readonly requiredLevel: number;
  readonly npcId?: number;
  readonly giver: string;
  readonly where: string;
  readonly note?: string;
  /** Quests you must finish first, in order. The first step is where the whole chain starts. */
  readonly chain?: readonly ChainStep[];
}

/** One earlier quest in a dungeon quest's chain. */
export interface ChainStep {
  readonly id: number;
  readonly name: string;
  /** Who (or what) gives the quest. */
  readonly giver: string;
  readonly npcId?: number;
  /** Same format as DungeonQuest.where: "Marshal's Refuge, Un'Goro Crater (45.4, 8.4)". */
  readonly where: string;
  /** What the step asks you to do, in one plain sentence. */
  readonly task: string;
}
