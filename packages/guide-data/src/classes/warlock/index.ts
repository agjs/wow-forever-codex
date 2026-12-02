// Forever Codex guide data. The website and the addon are both built from this package.
import { sharedGold } from "../../gold/gold.data.ts";
import type { GoldTip } from "../../gold/gold.types.ts";
import { route } from "../../leveling/leveling.data.ts";
import type { RouteStep } from "../../leveling/leveling.types.ts";
import { classRoute } from "../../leveling/leveling.utils.ts";
import type { ClassGuide } from "../classes.types.ts";
import {
  emergencyButtons,
  keybinds,
  macros,
  priorityListInfo,
  priorityLists,
  rotation,
  spells,
  statPriority,
} from "./combat.data.ts";
import { deepDive, mechanics } from "./deepDive.data.ts";
import { demonAbilities } from "./demons.data.ts";
import { endgamePlan } from "./endgame.data.ts";
import { consumables, enchantsAt60, gear } from "./gear.data.ts";
import { abilities, checkpoints, milestones } from "./leveling.data.ts";
import { extraLinks, meta, sources } from "./meta.data.ts";
import { enchanting, tailoring, warlockProfessionLinks } from "./professions.data.ts";
import { classQuests, removedSpells } from "./quests.data.ts";
import { racials } from "./racials.data.ts";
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
import { deathmistGuide } from "./tierset.data.ts";
import { trainerCategories, trainerSpellInfo, trainerSpells } from "./trainer.data.ts";

/** An Orc is still in Durotar at level 10, before the shared route starts at 13. */
const orcStart: RouteStep = {
  levels: { min: 10, max: 12 },
  zones: "Durotar",
  hub: "Razor Hill (the Horde town in the middle of Durotar)",
  how: "You're already here.",
  notes:
    "Quest around Razor Hill. Your Voidwalker quest starts here with Ophek (54.2, 41.2), who sends you to Gan'rul Bloodeye in Orgrimmar (48.2, 45.4).",
  changedInForever: false,
};

/** Mooncloth is a Tailoring recipe with a cooldown, so the route leaves it out and the Gold page says why. */
const mooncloth: GoldTip = {
  title: "Mooncloth every four days",
  text: "Once every 3.958 days a tailor can turn 2 Felcloth into 1 Mooncloth at a moonwell. You need Tailoring 230, which means Artisan Tailoring from Daryl Stack in Hillsbrad Foothills (Tailoring 200, 5 gold), and Pattern: Mooncloth from Qia in Everlook, Winterspring (61.2, 37.2) for 1 gold 90 silver. The pattern binds when picked up, so this character has to walk to Everlook once. Felcloth can be traded: farm it on another character from level 50+ demons and satyrs in Felwood and Azshara, or buy it.",
  origin: "forever",
};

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
  demonAbilities,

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
    "Off-hand",
    "Wand",
  ],
  enchantPlan: { rules: [], bands: [], sources: [] },
  enchantsAt60,
  consumables,

  route: classRoute(route, {}, [orcStart]),
  checkpoints,
  abilities,
  milestones,

  crafting: [tailoring, enchanting],
  gold: { ...sharedGold, general: [...sharedGold.general, mooncloth], bands: [] },

  addons,
  qualityOfLife,
  racials,

  endgamePlan,
  tierSet: {
    title: "Deathmist set",
    icon: "inv_bracer_13",
    heading: "Deathmist set: the Dreadmist upgrade quest chain",
    description:
      "Every step of the Deathmist (dungeon set) quest chain for a Horde Warlock in WoW: Forever: where the Dreadmist pieces drop, where Mokvar is and what each quest asks for.",
    lead: "Deathmist is the upgrade of Dreadmist, the Warlock dungeon set. You collect the eight Dreadmist pieces, then an orc called Mokvar in Orgrimmar trades them for Deathmist pieces through one long quest chain in four parts. Tick a step when it is done: your ticks are saved in this browser.",
    plan: deathmistGuide,
  },

  deepDive,
};
