// Forever Codex guide data. The website and the addon are both built from this package.
import type {
  EmergencyButton,
  Keybind,
  Macro,
  Mechanic,
  PriorityListInfo,
  PriorityStep,
  Rotation,
  SpellInfo,
  StatPriority,
} from "../combat/combat.types.ts";
import type { Source, TitledText, WowheadLinks } from "../common/index.ts";
import type { DungeonNotes } from "../dungeons/dungeons.types.ts";
import type { DefensePlan, EndgamePlan, TierSet } from "../endgame/endgame.types.ts";
import type { Consumable, EnchantPlan, GearItem, SlotEnchant } from "../gear/gear.types.ts";
import type { Gold } from "../gold/gold.types.ts";
import type { Ability, Checkpoint, Milestone, RouteStep } from "../leveling/leveling.types.ts";
import type { Meta } from "../meta/meta.types.ts";
import type { CraftingProfession } from "../professions/professions.types.ts";
import type { Pvp } from "../pvp/pvp.types.ts";
import type { Addon, QualityOfLife, Racial } from "../setup/setup.types.ts";
import type {
  SecondSpec,
  Talent,
  TalentFilter,
  TalentSummary,
  TalentTree,
  TalentTreeBackgrounds,
  TalentTreeNames,
} from "../talents/talents.types.ts";
import type {
  ClassQuests,
  DemonAbilities,
  RemovedSpell,
  TrainerSpell,
  TrainerSpellInfo,
} from "../trainer/trainer.types.ts";

/** The classes the codex has a guide for. Also the first part of each class page's address. */
export type ClassKey = "druid" | "warlock";

/** The job a class does in a group. Dungeon advice aimed at one role is shown only to that role. */
export type ClassRole = "tank" | "damage" | "healer";

/** Page copy that is only true for some classes. */
export interface ClassPageCopy {
  /** The lead paragraph under the Trainer heading. */
  readonly trainerLead: string;
  /** The lead paragraph under the Setup heading. */
  readonly setupLead: string;
  /** The sentence after the action-bar note about macros without an addon. Empty when the class has none. */
  readonly noAddonMacros: string;
}

/** A class the codex does not have a guide for yet. */
export interface UpcomingClass {
  readonly className: string;
}

/** The Deep dive page's class-only blocks. A class without a block leaves it out of its page. */
export interface DeepDiveInfo {
  /** Show the bear armor calculator, the derived stats and the talent-to-spell table. Only the Feral druid's math. */
  readonly bearMath: boolean;
  /** Profession and account notes, one block. Empty when the class has none. */
  readonly professions: readonly TitledText[];
  /** How the level 60 rotation works, step by step. Empty when the class has no explanation. */
  readonly rotation: readonly Mechanic[];
}

/**
 * Everything the codex says about one character: a class played one way (Feral Druid bear tank, ...).
 * Content that is the same for every character (dungeons, the leveling route, camps, Cooking, Fishing)
 * is exported on its own. Optional parts are pages that a class may not have yet.
 */
export interface ClassGuide {
  readonly key: ClassKey;
  /** The class's name in game, for example "Druid". */
  readonly className: string;
  /** The class token the game client reports, for example "DRUID". The addon picks its data by it. */
  readonly classToken: string;
  /** What this guide plays the class as, for example "Bear tank". */
  readonly specName: string;
  readonly role: ClassRole;
  /** Wowhead icon for the class picker. */
  readonly icon: string;
  /** The class's color in game, as a hex code without "#". */
  readonly color: string;

  /** Lead paragraphs and notes on the pages that differ per class. */
  readonly pageCopy: ClassPageCopy;
  readonly meta: Meta;
  readonly sources: readonly Source[];
  /** Spells and items named in this class's guide text that no other part links. */
  readonly extraLinks: WowheadLinks;

  // Talents
  readonly talents: Readonly<Record<string, Talent>>;
  readonly talentTree: TalentTree;
  readonly talentTreeNames: TalentTreeNames;
  readonly talentTreeBackgrounds: TalentTreeBackgrounds;
  /** The talent to take at each level, from 10 to 60. */
  readonly talentOrder: readonly string[];
  readonly talentOrderNotes: Readonly<Record<string, string>>;
  readonly talentSummaries: Readonly<Record<string, TalentSummary>>;
  /** Filter chips on the talent page. Empty when the class has nothing worth filtering by. */
  readonly talentFilters: readonly TalentFilter[];
  readonly secondSpec?: SecondSpec;

  // Rotation
  readonly rotation: Rotation;
  readonly priorityListInfo: readonly PriorityListInfo[];
  readonly priorityLists: Readonly<Record<string, readonly PriorityStep[]>>;
  readonly spells: Readonly<Record<string, SpellInfo>>;
  readonly emergencyButtons: readonly EmergencyButton[];
  readonly mechanics: readonly Mechanic[];
  readonly statPriority: StatPriority;
  readonly macros: readonly Macro[];
  readonly keybinds: readonly Keybind[];

  // Trainer
  readonly trainerSpells: readonly TrainerSpell[];
  readonly trainerSpellInfo: Readonly<Record<string, TrainerSpellInfo>>;
  /** Category key -> its label on the trainer page. */
  readonly trainerCategories: Readonly<Record<string, string>>;
  readonly classQuests: ClassQuests;
  readonly removedSpells: readonly RemovedSpell[];
  /** Demon abilities taught by grimoires. Missing for a class without demons. */
  readonly demonAbilities?: DemonAbilities;

  // Gear
  readonly gear: readonly GearItem[];
  /** The gear slots this class fills, in the order the gear page shows them. */
  readonly gearSlots: readonly string[];
  readonly enchantPlan: EnchantPlan;
  readonly enchantsAt60: readonly SlotEnchant[];
  readonly consumables: readonly Consumable[];

  // Dungeons
  /** Dungeon text that only this class gets (see `dungeonNotes` in the dungeons domain). Missing when there is none. */
  readonly dungeonNotes?: Readonly<Record<string, DungeonNotes>>;

  // Leveling
  /** The leveling route for this class: the shared steps with the class's notes. Missing hides the route on the Road page. */
  readonly route?: readonly RouteStep[];
  readonly checkpoints: readonly Checkpoint[];
  readonly abilities: readonly Ability[];
  readonly milestones: readonly Milestone[];

  // Professions and gold
  /** The character's two main professions. */
  readonly crafting: readonly CraftingProfession[];
  /** Making gold. Missing when the guide has no gold plan for the class yet: the Gold section is then hidden. */
  readonly gold?: Gold;

  // Setup
  readonly addons: readonly Addon[];
  readonly qualityOfLife: QualityOfLife;
  readonly racials: readonly Racial[];

  // Level 60
  readonly endgamePlan?: EndgamePlan;
  readonly tierSet?: TierSet;
  readonly defensePlan?: DefensePlan;

  // Deep dive
  readonly deepDive?: DeepDiveInfo;

  // PvP
  readonly pvp?: Pvp;
  readonly pvpLinks?: WowheadLinks;
}
