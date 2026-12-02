import type { ClassGuide, ClassKey } from "@codex/guide-data";
import { classIcon } from "../lib/wowhead/wowhead.utils.ts";

/** Sidebar groups in order. "Character" is titled "Your <class>" on the page. */
export const SECTION_GROUPS = ["Play", "Character", "Professions", "More"] as const;
export type SectionGroup = (typeof SECTION_GROUPS)[number];

/** What a section says on the page, in the sidebar and to search engines. */
export interface SectionText {
  readonly title: string;
  readonly icon: string;
  readonly heading: string;
  readonly description: string;
}

export interface SectionDef {
  /** Address under the class: "" is the class's home page (Today). */
  readonly slug: string;
  readonly group: SectionGroup;
  /** Only these classes have the section. Omit it when every class has one. */
  readonly classes?: readonly ClassKey[];
  /** The section's text for a class, or undefined when the class does not have the section. */
  readonly text: (guide: ClassGuide) => SectionText | undefined;
}

/** "Druid (Bear tank)": how a class is named in descriptions. */
const who = (guide: ClassGuide): string => `${guide.className} (${guide.specName})`;

/** Every page of the guide. A class gets a section only when its text is defined for it. */
export const SECTION_DEFS: readonly SectionDef[] = [
  {
    slug: "",
    group: "Play",
    text: (guide) => ({
      title: "Today",
      icon: "inv_misc_pocketwatch_01",
      heading: "What to do at your level",
      description: `WoW: Forever ${who(guide)}: where to quest, what to train and which talent to take at your level.`,
    }),
  },
  {
    slug: "road",
    group: "Play",
    text: (guide) => ({
      title: "Road to 60",
      icon: "inv_misc_map_01",
      heading: "Road to 60",
      description: `A checkpointed leveling plan for a WoW: Forever ${who(guide)}: zones, dungeons, talents and loot.`,
    }),
  },
  {
    slug: "level-60",
    group: "Play",
    text: (guide) =>
      guide.endgamePlan && {
        title: "Level 60 plan",
        icon: "inv_misc_head_dragon_01",
        heading: "Level 60 plan: getting ready for raids",
        description: `A checklist for a level 60 WoW: Forever ${who(guide)}: mount, gear, professions and dungeons, in the order to do them.`,
      },
  },
  {
    slug: "dungeon-set",
    group: "Play",
    text: (guide) =>
      guide.tierSet && {
        title: guide.tierSet.title,
        icon: guide.tierSet.icon,
        heading: guide.tierSet.heading,
        description: guide.tierSet.description,
      },
  },
  {
    slug: "dungeons",
    group: "Play",
    text: (guide) => ({
      title: "Dungeons",
      icon: "inv_misc_key_03",
      heading: "Dungeon cheat sheets",
      description: `Route, bosses and dangers for every WoW: Forever dungeon from Ragefire Chasm to Scholomance, for ${who(guide)}.`,
    }),
  },
  {
    slug: "dungeon-quests",
    group: "Play",
    text: () => ({
      title: "Dungeon quests",
      icon: "inv_misc_note_01",
      heading: "Dungeon quests",
      description: "Every Horde dungeon quest for levels 50–60 in WoW: Forever, grouped by where you pick it up.",
    }),
  },
  {
    slug: "talents",
    group: "Character",
    text: (guide) => ({
      title: "Talents",
      icon: classIcon(guide.className),
      heading: "Talents",
      description: `Talent order for every level from 10 to 60 in WoW: Forever for ${who(guide)}.`,
    }),
  },
  {
    slug: "rotation",
    group: "Character",
    text: (guide) => ({
      title: "Rotation",
      icon: guide.icon,
      heading: "Rotation",
      description: `Which button to press as a WoW: Forever ${who(guide)} on one, two or many enemies.`,
    }),
  },
  {
    slug: "trainer",
    group: "Character",
    text: (guide) => ({
      title: "Trainer",
      icon: "inv_misc_book_09",
      heading: "Trainer: new spells by level",
      description: `${guide.className} spells and class quests by level in WoW: Forever, with costs.`,
    }),
  },
  {
    slug: "gear",
    group: "Character",
    // Hidden until the class has gear data.
    text: (guide) =>
      guide.gear.length > 0
        ? {
            title: "Gear",
            icon: "inv_chest_leather_04",
            heading: "What to wear",
            description: `Gear and enchants for every slot and level in WoW: Forever for ${who(guide)}.`,
          }
        : undefined,
  },
  {
    slug: "professions",
    group: "Professions",
    text: (guide) => {
      const crafts = guide.crafting.map((profession) => profession.name).join(", ");
      return {
        title: "Professions",
        icon: guide.crafting[0]?.icon ?? "trade_engineering",
        heading: "Professions",
        description: `${crafts ? `${crafts}, ` : ""}Cooking and Fishing 1–300 in WoW: Forever for ${who(guide)}${guide.gold ? ", plus making gold" : ""}.`,
      };
    },
  },
  {
    slug: "camps",
    group: "Professions",
    text: () => ({
      title: "Camps & Crates",
      icon: "spell_fire_fire",
      heading: "Camps & Crates",
      description: "How WoW: Forever camps, Waylaid Crates, Merchant's Favor and Craftsman's Writs work.",
    }),
  },
  {
    slug: "pvp",
    group: "More",
    text: (guide) =>
      guide.pvp && {
        title: "PvP",
        icon: "ability_dualwield",
        heading: "PvP",
        description: `${who(guide)} PvP in WoW: Forever: how to beat every Alliance class.`,
      },
  },
  {
    slug: "setup",
    group: "More",
    text: (guide) => ({
      title: "Setup",
      icon: "inv_misc_gear_01",
      heading: "Setup",
      description: `Action bars, settings, macros, keybinds and addons for ${who(guide)} in WoW: Forever.`,
    }),
  },
  {
    slug: "deep-dive",
    group: "More",
    // Only classes with deep-dive data have the page. Its blocks depend on the class (see `deepDive`).
    text: (guide) =>
      guide.deepDive && {
        title: "Deep dive",
        icon: "inv_misc_book_11",
        heading: "Deep dive",
        description: guide.deepDive.bearMath
          ? "Bear tank math for WoW: Forever: armor, talent effects, stat priority and what changed from Classic."
          : `The mechanics behind ${who(guide)} in WoW: Forever: what changed from Classic, the level 60 rotation, stat priority and every ability by level.`,
      },
  },
];
