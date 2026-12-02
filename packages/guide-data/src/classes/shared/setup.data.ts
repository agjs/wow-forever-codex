// Forever Codex guide data. The website and the addon are both built from this package.
// Setup entries that are true for every class. A class guide lists the ones that fit it, in its own order.
import type { Addon } from "../../setup/setup.types.ts";

export const questieAddon: Addon = {
  name: "Questie",
  why: "Shows quest objectives on your map. A version that works with Forever is listed.",
  worksInForever: true,
};

export const questieTraceAddon: Addon = {
  name: "QuestieTrace",
  why: "A companion addon that records Forever's new quests, which the Questie database for Classic does not have yet.",
  worksInForever: true,
};

/** The comfort-features addon. A class adds its own buff reminders to the end of `why`, if it has any. */
export const qualityOfLifeAddonBase = {
  name: "Quality of Life Forever or Enhance QoL",
  why: "Many small comfort features, all off until you turn them on.",
  worksInForever: true,
} as const satisfies Addon;

export const dbmAddon: Addon = {
  name: "DBM or BigWigs",
  why: "Warning addons for boss fights, used in raids at level 60. Raids are large group dungeons.",
  worksInForever: false,
};

export const leatrixAddon: Addon = {
  name: "Leatrix Plus",
  why: "Small tweaks that make the game more convenient.",
  worksInForever: false,
};

export const weakAurasAddon: Addon = {
  name: "WeakAuras",
  why: "Sources disagree on whether a version for Forever exists. Wait before installing it.",
  worksInForever: false,
};

export const autoLootSetting = {
  title: "Auto loot",
  text: "Press Esc, open Options, then Controls, and turn on Auto Loot. Saves a click on every kill, and you'll loot and skin a lot.",
};

export const enemyHealthBarsSetting = {
  title: "Enemy health bars",
  text: "Press V to show health bars above enemies. You see every enemy in a pull and which ones are hurt.",
};

export const builtInToolsSetting = {
  title: "Built-in tools first",
  text: "Forever has a built-in damage meter and a screen layout editor (Edit Mode). Try them before installing addons that do the same thing.",
};

export const eatCookedHabit = {
  title: "Eat cooked food",
  text: "In Forever almost every cooked food gives the Well Fed buff, which adds 5% experience from kills for 15 minutes. Cook what you skin and fish.",
};

export const hearthstoneHabit = {
  title: "Set your hearthstone ahead",
  text: "Before you leave a town, set your hearthstone at the next quest town on your route, not the one you're leaving.",
};

export const flightPathsHabit = {
  title: "Grab every flight path",
  text: "Talk to the flight master in every new town, even if you don't fly yet. It saves long runs later.",
};

export const restedHabit = {
  title: "Use rested experience",
  text: "Log out in an inn or next to your Camp Tent. Rested experience doubles the experience from kills until it runs out.",
};

export const newSpellsHabit = {
  title: "Put new spells on your bars",
  text: "Forever doesn't add newly trained spells to your action bars. After every trainer visit, open your spellbook (P) and drag the new spells onto your bars.",
};

export const bagsHabit = {
  title: "Equip new bags yourself",
  text: "New bags don't go into an empty bag slot on their own. Drag each one onto a free bag slot next to your backpack.",
};

export const sellGreyHabit = {
  title: "Sell grey items",
  text: "Grey items are only worth vendor gold. Sell them every time you're in town to keep bag space free.",
};

/** Source for the shared comfort-features addon. */
export const qualityOfLifeSource = {
  title: "Quality of Life Forever (CurseForge)",
  url: "https://www.curseforge.com/wow/addons/quality-of-life-forever",
};

export const bestAddonsSource = {
  title: "Best Forever addons (Leprestore)",
  url: "https://leprestore.com/guides/world-of-warcraft-forever/wow-forever-best-addons/",
};
