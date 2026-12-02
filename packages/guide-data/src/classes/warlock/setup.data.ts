// Forever Codex guide data. The website and the addon are both built from this package.
import type { Addon, QualityOfLife } from "../../setup/setup.types.ts";
import {
  autoLootSetting,
  bagsHabit,
  bestAddonsSource,
  builtInToolsSetting,
  dbmAddon,
  eatCookedHabit,
  enemyHealthBarsSetting,
  flightPathsHabit,
  hearthstoneHabit,
  leatrixAddon,
  newSpellsHabit,
  qualityOfLifeAddonBase,
  qualityOfLifeSource,
  questieAddon,
  questieTraceAddon,
  restedHabit,
  sellGreyHabit,
  weakAurasAddon,
} from "../shared/setup.data.ts";

export const addons: readonly Addon[] = [
  qualityOfLifeAddonBase,
  questieAddon,
  questieTraceAddon,
  dbmAddon,
  leatrixAddon,
  weakAurasAddon,
];

export const qualityOfLife: QualityOfLife = {
  actionBars: {
    intro:
      "A Warlock has no forms, so the game's own action bars are enough. You don't need an action-bar addon for this class.",
    steps: [
      "Open your spellbook (P) after every trainer visit.",
      "Drag each new spell onto a bar you can reach while casting.",
    ],
    alt: "",
  },
  settings: [autoLootSetting, enemyHealthBarsSetting, builtInToolsSetting],
  habits: [eatCookedHabit, hearthstoneHabit, flightPathsHabit, restedHabit, newSpellsHabit, bagsHabit, sellGreyHabit],
  checklist: [
    "Food and water",
    "At least 4 free bag slots",
    "Hearthstone set to your next town",
    "Your demon summoned before the pull",
  ],
  sources: [qualityOfLifeSource, bestAddonsSource],
};
