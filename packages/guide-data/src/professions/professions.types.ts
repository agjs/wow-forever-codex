// Forever Codex guide data. The website and the addon are both built from this package.
import type { ClassRole } from "../classes/classes.types.ts";
import type { Origin, Reagent, Source } from "../common/index.ts";

/** The secondary professions every character can have next to its two main ones. */
export interface Professions {
  readonly cooking: Cooking;
  readonly fishing: Fishing;
}

/** A main profession that crafts items (Leatherworking, Tailoring, Enchanting, ...), leveled from 1 to 300. */
export interface CraftingProfession {
  readonly key: string;
  readonly name: string;
  readonly icon: string;
  readonly changes: readonly string[];
  readonly ranks: readonly ProfessionRank[];
  /** The gathering profession that feeds it, when the character has one (Skinning for Leatherworking). */
  readonly gathering?: GatheringProfession;
  readonly steps: readonly CraftStep[];
  /** Skill ranges with no verified recipe. Shown on the page and in the addon, between the steps. Missing when there are none. */
  readonly gaps?: readonly SkillGap[];
  readonly subcrafts: readonly Subcraft[];
  readonly farming: readonly FarmingSpot[];
  readonly usefulCrafts: readonly UsefulCraft[];
  readonly gold: readonly string[];
  readonly sources: readonly Source[];
}

/** A skill range the route cannot cover with a verified recipe. Steps never overlap a gap. */
export interface SkillGap {
  readonly from: number;
  readonly to: number;
  readonly note: string;
}

export interface GatheringProfession {
  readonly name: string;
  readonly ranks: readonly ProfessionRank[];
}

export interface ProfessionRank {
  readonly skill: number;
  readonly cap: number;
  readonly name: string;
  readonly where: string;
  readonly requirement: string;
  readonly origin: Origin;
}

export interface CraftStep {
  readonly from: number;
  readonly to: number;
  readonly craft: string;
  readonly spellId: number;
  readonly count: number;
  readonly skillColors: readonly number[];
  readonly reagents: readonly Reagent[];
  readonly recipeFrom: string;
  readonly note: string;
  readonly origin: Origin;
}

export interface Subcraft {
  readonly name: string;
  readonly spellId: number;
  readonly reagents: readonly Reagent[];
  readonly note: string;
  readonly expandInTotals: boolean;
  /** How many one craft produces, when it's more than 1. */
  readonly makes?: number;
}

export interface FarmingSpot {
  readonly material: string;
  readonly levels: string;
  readonly zone: string;
  readonly where: string;
  readonly note: string;
  readonly origin: Origin;
}

/** A craft worth making, linked to its item when the item ID is known, otherwise to its spell. */
export interface UsefulCraft {
  readonly name: string;
  readonly skill: number;
  readonly why: string;
  readonly itemId?: number;
  readonly spellId?: number;
  readonly origin: Origin;
}

export interface Cooking {
  readonly changes: readonly string[];
  readonly ranks: readonly ProfessionRank[];
  readonly steps: readonly CookingStep[];
  /** Foods worth cooking. Each one names the roles it suits, so a class sees only its own. */
  readonly food: readonly Food[];
  readonly gold: readonly string[];
  readonly sources: readonly Source[];
  /** Notes about food, each for the roles it suits. */
  readonly foodNotes: readonly RoleNote[];
}

/** A note shown only to the listed roles. */
export interface RoleNote {
  readonly roles: readonly ClassRole[];
  readonly text: string;
}

export interface CookingStep {
  readonly from: number;
  readonly to: number;
  readonly craft: string;
  readonly count: number;
  readonly materials: string;
  readonly recipeFrom: string;
  readonly materialsFrom: string;
  readonly note: string;
  readonly origin: Origin;
}

export interface Food {
  readonly levels: string;
  readonly name: string;
  readonly effect: string;
  readonly recipeFrom: string;
  readonly itemId?: number;
  /** The roles this food suits. A class with another role does not see it. */
  readonly roles: readonly ClassRole[];
  readonly origin: Origin;
}

export interface Fishing {
  readonly changes: readonly string[];
  readonly ranks: readonly ProfessionRank[];
  readonly steps: readonly FishingStep[];
  readonly gear: readonly FishingGear[];
  readonly valuable: readonly ValuableFish[];
  readonly sources: readonly Source[];
}

export interface FishingStep {
  readonly from: number;
  readonly to: number;
  readonly zone: string;
  readonly where: string;
  readonly catch: string;
  readonly note: string;
  readonly origin: Origin;
}

export interface FishingGear {
  readonly name: string;
  readonly what: string;
  readonly where: string;
  readonly itemId?: number;
  readonly origin: Origin;
}

export interface ValuableFish {
  readonly fish: string;
  readonly use: string;
  readonly where: string;
  readonly origin: Origin;
}
