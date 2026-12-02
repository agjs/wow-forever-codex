// Forever Codex guide data. The website and the addon are both built from this package.
import type { Addon, QualityOfLife, Racial } from "../../setup/setup.types.ts";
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
  {
    name: "Bartender4 or Dominos",
    why: "Action bars that switch with your form, so every bar changes when you shift, not just bar 1. Pick one, not both.",
    worksInForever: true,
  },
  {
    ...qualityOfLifeAddonBase,
    why: `${qualityOfLifeAddonBase.why} Turn on the missing-buff reminder for Mark of the Wild and Thorns.`,
  },
  questieAddon,
  questieTraceAddon,
  {
    name: "A threat meter (ThreatClassic2 or Details)",
    why: "Shows how far ahead you are on threat for each enemy. Threat is how much an enemy wants to attack you. Check that a version for Forever exists before you install it.",
    worksInForever: false,
  },
  {
    name: "Threat Plates",
    why: "Name tags above enemies that change color when you lose aggro (when an enemy stops attacking you). Method calls it essential for tanks.",
    worksInForever: false,
  },
  dbmAddon,
  leatrixAddon,
  weakAurasAddon,
];

export const qualityOfLife: QualityOfLife = {
  actionBars: {
    intro:
      "The game's own bars only switch bar 1 when you change form. An action-bar addon can make every bar switch. Install only one of these, because they fight over the same buttons.",
    steps: [
      "Install Bartender4 (the version marked for WoW: Forever).",
      "Type /bt in chat to open its settings.",
      "Pick a bar on the left, for example Bar 2, then open State Configuration.",
      "Next to Bear Form, Cat Form and Travel Form, choose which page the bar shows. A form set to \"Don't Page\" won't switch.",
      "Repeat for every bar you want to switch, then put your bear buttons and cat buttons on their pages.",
      "Shift into each form once to check that every bar switches.",
    ],
    alt: "Dominos does the same thing through each bar's paging settings. ActionBarPaging is a lighter option that adds paging to the game's own bars (its author tested it on the Forever beta). No source has confirmed that druid form paging is perfect in Forever yet, so test it once.",
  },
  settings: [
    autoLootSetting,
    {
      title: "Target of target",
      text: "Turn on the target-of-target frame in the interface options. It shows who your enemy is hitting. If it isn't you, use Growl.",
    },
    enemyHealthBarsSetting,
    {
      title: "Form bar visible",
      text: "Keep the small form bar (stance bar) on screen. It shows which form you're in, and its order is the stance number your macros use.",
    },
    builtInToolsSetting,
  ],
  habits: [
    eatCookedHabit,
    {
      title: "Keep your buffs up",
      text: "Mark of the Wild and Thorns fall off all the time. Quality of Life Forever and Enhance QoL can remind you when a buff is missing.",
    },
    hearthstoneHabit,
    flightPathsHabit,
    restedHabit,
    newSpellsHabit,
    bagsHabit,
    {
      title: "Only buy ranks you use",
      text: "Skip the optional caster spells at the trainer. The Trainer tab marks them.",
    },
    sellGreyHabit,
  ],
  checklist: [
    "Skinning Knife in your bags",
    "Fishing pole and lures",
    "Food and water",
    "At least 4 free bag slots",
    "Mark of the Wild and Thorns on",
    "Hearthstone set to your next town",
  ],
  sources: [
    {
      title: "Bartender4 for WoW Forever (mmonster)",
      url: "https://mmonster.co/wow-forever/guides/addons/bartender4",
    },
    {
      title: "Bartender4 vs Dominos for Forever",
      url: "https://wowforeveraddons.com/compare/bartender4-vs-dominos",
    },
    {
      title: "ActionBarPaging Forever (Warperia)",
      url: "https://warperia.com/addon-forever/actionbarpaging/",
    },
    qualityOfLifeSource,
    bestAddonsSource,
    {
      title: "Method: Feral tank interface and addons",
      url: "https://www.method.gg/wow-forever/class-guides/feral-tank-druid/interface-addons-and-macros",
    },
  ],
};

export const racials: readonly Racial[] = [
  {
    name: "Wind Blessed",
    text: "Passive: 2% haste, so you attack and cast 2% faster. More swings means more rage.",
  },
  {
    name: "Skysight",
    text: "Run 15% faster (mounted too) for 30 seconds, usable every 2 minutes. Use it next to an elemental convergence and you become Charged for 1 hour, which doubles it to 30%. Charged stays through death but ends when you enter a raid.",
  },
  {
    name: "Read Leyline",
    text: "Regenerate health and mana 50% faster for 15 seconds, usable every 2 minutes. Use it next to a leyline and you become Attuned for 1 hour, which doubles it. Attuned stays through death but ends when you enter a raid. It can't be used while Innervate is on you.",
  },
  {
    name: "Walk on Air",
    text: "Glide for 10 seconds, usable every 90 seconds. Lets you safely jump off ledges, for example in Blackrock Depths.",
  },
  {
    name: "Elemental Insight",
    text: "5% more damage against elementals. Good for Molten Core, the first raid.",
  },
];
