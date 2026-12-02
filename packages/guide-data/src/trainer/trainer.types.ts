// Forever Codex guide data. The website and the addon are both built from this package.
import type { Origin, Source } from "../common/index.ts";

export interface TrainerSpell {
  readonly level: number;
  readonly name: string;
  readonly rank: number;
  readonly spellId: number;
  readonly cost: number;
  readonly fromQuest: boolean;
}

export interface TrainerSpellInfo {
  /** Key into the class's `trainerCategories`. "skip" marks spells this build rarely uses. */
  readonly category: string;
  readonly icon: string;
  readonly text: string;
}

export interface ClassQuests {
  readonly quests: readonly ClassQuest[];
  readonly sources: readonly Source[];
}

export interface ClassQuest {
  readonly level: number;
  readonly name: string;
  readonly questId?: number;
  readonly start: string;
  readonly steps: readonly string[];
  readonly reward: string;
  readonly required: boolean;
  readonly note: string;
  readonly origin: Origin;
}

/** A spell Blizzard removed from WoW: Forever, with where that was announced. */
export interface RemovedSpell {
  readonly name: string;
  readonly spellId: number;
  readonly removedIn: string;
  readonly source: string;
}

/** A grimoire that teaches a demon an ability. Read it while the demon is summoned, then the ability is learned. */
export interface DemonGrimoire {
  readonly itemId: number;
  /** The item's name in game, for example "Grimoire of Firebolt (Rank 2)". */
  readonly name: string;
  /** The demon that learns the ability, for example "Imp". */
  readonly demon: string;
  readonly ability: string;
  /** The rank the grimoire teaches, or null for an ability with no ranks. */
  readonly rank: number | null;
  readonly requiredLevel: number;
  /** Where to buy it. Missing when no vendor is verified for it. */
  readonly vendor?: DemonVendor;
}

export interface DemonVendor {
  /** The vendor's name in game, for example "Kurgul". */
  readonly name: string;
  /** Where to find the vendor, with map coordinates, for example "Orgrimmar (47.5, 47.2)". */
  readonly where: string;
  /** The buy price, for example "90 copper". */
  readonly price: string;
}

export interface DemonAbilities {
  /** Where demon trainers stand and what they sell, in plain words. */
  readonly intro: string;
  readonly grimoires: readonly DemonGrimoire[];
  readonly sources: readonly Source[];
}
