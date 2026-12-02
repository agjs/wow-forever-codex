// Forever Codex guide data. The website and the addon are both built from this package.
import { sharedGold } from "../../gold/gold.data.ts";
import { route } from "../../leveling/leveling.data.ts";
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
import { abilities, checkpoints, milestones } from "./leveling.data.ts";
import { extraLinks, meta, sources } from "./meta.data.ts";
import { enchanting, tailoring, warlockProfessionLinks } from "./professions.data.ts";
import { classQuests, removedSpells } from "./quests.data.ts";
import { addons, qualityOfLife } from "./setup.data.ts";
import {
  talentFilters,
  talentOrder,
  talentOrderNotes,
  talentSummaries,
  talents,
  talentTree,
  talentTreeBackgrounds,
  talentTreeNames,
} from "./talents.data.ts";
import { trainerCategories, trainerSpellInfo, trainerSpells } from "./trainer.data.ts";

/** The Orc Horde Warlock: Affliction, leveled from 10 to 60 with no respec. */
export const warlock: ClassGuide = {
  key: "warlock",
  className: "Warlock",
  classToken: "WARLOCK",
  specName: "Affliction",
  role: "damage",
  icon: "spell_shadow_curseofsargeras",
  color: "8788ee",

  pageCopy: {
    trainerLead: "Most new spells come on even levels.",
    setupLead: "Make the game easier: settings, habits, macros and addons.",
    noAddonMacros: "",
  },

  meta,
  sources,
  extraLinks: { ...extraLinks, ...warlockProfessionLinks },

  talents,
  talentTree,
  talentTreeNames,
  talentTreeBackgrounds,
  talentOrder,
  talentOrderNotes,
  talentSummaries,
  talentFilters,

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
  trainerCategories,
  classQuests,
  removedSpells,

  // Not written yet: gear, enchants and consumables come in later steps.
  gear: [],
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
    "Wand",
  ],
  enchantPlan: { rules: [], bands: [], sources: [] },
  enchantsAt60: [],
  consumables: [],

  route,
  checkpoints,
  abilities,
  milestones,

  crafting: [tailoring, enchanting],
  gold: { ...sharedGold, bands: [] },

  addons,
  qualityOfLife,
  racials: [],
};
