// Forever Codex guide data. The website and the addon are both built from this package.

import type { ClassGuide } from "../classes.types.ts";
import {
  emergencyButtons,
  keybinds,
  macros,
  mechanics,
  priorityListInfo,
  priorityLists,
  rotation,
  spells,
  statPriority,
} from "./combat.data.ts";
import { deepDive } from "./deepDive.data.ts";
import { defensePlan } from "./defense.data.ts";
import { dungeonNotes } from "./dungeons.data.ts";
import { endgamePlan } from "./endgame.data.ts";
import { feralheartGuide } from "./feralheart.data.ts";
import { consumables, enchantPlan, enchantsAt60, gear } from "./gear.data.ts";
import { gold } from "./gold.data.ts";
import { abilities, checkpoints, druidRoute, milestones } from "./leveling.data.ts";
import { extraLinks, meta, sources } from "./meta.data.ts";
import { leatherworking } from "./professions.data.ts";
import { pvp, pvpLinks } from "./pvp.data.ts";
import { addons, qualityOfLife, racials } from "./setup.data.ts";
import {
  secondSpec,
  talentFilters,
  talentOrder,
  talentOrderNotes,
  talentSummaries,
  talents,
  talentTree,
  talentTreeNames,
} from "./talents.data.ts";
import { classQuests, removedSpells, trainerSpellInfo, trainerSpells } from "./trainer.data.ts";

/** The Horde Feral Druid bear tank. */
export const druid: ClassGuide = {
  key: "druid",
  className: "Druid",
  classToken: "DRUID",
  specName: "Bear tank",
  role: "tank",
  icon: "ability_racial_bearform",
  color: "ff7d0a",

  pageCopy: {
    trainerLead: "New spells come on even levels only. Optional spells are caster spells a bear rarely uses.",
    setupLead: "Make the game easier: bars that follow your form, settings, habits, macros and addons.",
    noAddonMacros: 'No addon? The "One button" macros below do a different thing in each form.',
  },

  meta,
  sources,
  extraLinks,

  talents,
  talentTree,
  talentTreeNames,
  talentTreeBackgrounds: { balance: 283, feral: 281, restoration: 282 },
  talentOrder,
  talentOrderNotes,
  talentSummaries,
  talentFilters,
  secondSpec,

  rotation,
  priorityListInfo,
  priorityLists,
  spells,
  emergencyButtons,
  mechanics,
  statPriority,
  macros,
  keybinds,

  trainerSpells,
  trainerSpellInfo,
  trainerCategories: { bear: "Bear", cat: "Cat", heal: "Self-heal", util: "Utility", skip: "Optional" },
  classQuests,
  removedSpells,

  gear,
  gearSlots: [
    "Head",
    "Neck",
    "Shoulder",
    "Back",
    "Chest",
    "Wrist",
    "Hands",
    "Waist",
    "Legs",
    "Feet",
    "Ring",
    "Trinket",
    "Weapon",
    "Idol",
  ],
  enchantPlan,
  enchantsAt60,
  consumables,

  dungeonNotes,

  route: druidRoute,
  checkpoints,
  abilities,
  milestones,

  crafting: [leatherworking],
  gold,

  addons,
  qualityOfLife,
  racials,

  endgamePlan,
  tierSet: {
    title: "Feralheart set",
    icon: "inv_bracer_09",
    heading: "Feralheart set: the Wildheart upgrade quest chain",
    description:
      "Every step of the Feralheart (dungeon set 2) quest chain for a Horde druid in WoW: Forever: where the Wildheart pieces drop, where Mokvar is and what each quest asks for.",
    lead: "Feralheart is the purple upgrade of Wildheart, the blue druid dungeon set. You collect the eight Wildheart pieces, then an orc called Mokvar in Orgrimmar trades them for Feralheart pieces through one long quest chain in four parts. Tick a step when it is done: your ticks are saved in this browser.",
    plan: feralheartGuide,
  },
  defensePlan,

  deepDive,

  pvp,
  pvpLinks,
};
