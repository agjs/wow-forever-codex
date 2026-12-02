// Forever Codex guide data. The website and the addon are both built from this package.
// Defense on items, enchant effects and materials: Wowhead's Forever database (November 30, 2026).
import type { DefensePlan } from "../../endgame/endgame.types.ts";

export const defensePlan: DefensePlan = {
  base: 300,
  cap: 440,
  intro:
    "Defense is on your character sheet and starts at 300 at level 60. Every point under 440 gives a raid boss 0.04% more chance to land a critical hit on you. This is every point of Defense you can get before raids.",
  gear: [
    {
      slot: "Weapon",
      name: "Unyielding Maul",
      defense: 11,
      how: "Gordok Tribute chest in Dire Maul North.",
      itemId: 18531,
    },
    {
      slot: "Legs",
      name: "Feralheart Legguards",
      defense: 9,
      how: "Feralheart set, part 3.",
      itemId: 226799,
    },
    {
      slot: "Shoulders",
      name: "Feralheart Pauldrons",
      defense: 5,
      how: "Feralheart set, part 3.",
      itemId: 226798,
    },
    { slot: "Chest", name: "Feralheart Armor", defense: 5, how: "Feralheart set, part 4.", itemId: 226804 },
    {
      slot: "Neck",
      name: "Horn of Ve'han",
      defense: 5,
      how: "Quest Work Well Done, from Tiala Whitemane in Mount Hyjal.",
      itemId: 275736,
    },
    { slot: "Head", name: "Feralheart Faceguard", defense: 4, how: "Feralheart set, part 4.", itemId: 226801 },
    {
      slot: "Wrists",
      name: "Feralheart Wristguards",
      defense: 3,
      how: "Feralheart set, part 1.",
      itemId: 226796,
    },
    { slot: "Feet", name: "Feralheart Treads", defense: 3, how: "Feralheart set, part 3.", itemId: 226803 },
  ],
  enchants: [
    {
      slot: "Wrists",
      name: "Enchant Bracer - Superior Deflection",
      defense: 9,
      how: "An enchanter needs 3 Large Brilliant Shards.",
    },
    {
      slot: "Neck",
      name: "Enchant Necklace - Deflection",
      defense: 5,
      how: "An enchanter needs 8 Greater Nether Essence, 2 Large Radiant Shards, 2 Dream Dust, 4 Cerulean Dye and 4 Magenta Dye.",
    },
  ],
  standardTotal: 359,
  extras: [
    {
      slot: "Chest, legs, hands and feet",
      name: "Wild Leather Armor Kit on all four",
      defense: 16,
      how: "+4 Defense and +10 Stamina each. You make it at Leatherworking 300 from 22 Fel Leather and 3 Enchanted Leather. It replaces the Rugged Armor Kit, so you give up 40 armor per piece.",
      itemId: 279258,
    },
    {
      slot: "Hands",
      name: "Feralheart Grips",
      defense: 7,
      how: "Feralheart set, part 2. Also 1% dodge. It replaces the Slaghide Gauntlets, so you give up 100 armor and their random stats.",
      itemId: 226802,
    },
    {
      slot: "Waist",
      name: "Feralheart Waistguard",
      defense: 7,
      how: "Feralheart set, part 2. It replaces the Dinosaur Hide Belt, so you give up about 95 armor.",
      itemId: 226797,
    },
    {
      slot: "Back",
      name: "Redoubt Cloak",
      defense: 7,
      how: "Gordok Tribute chest in Dire Maul North, the same chest as the Unyielding Maul. It replaces the Stalwart Cloak, so you give up 1% hit chance and 80 armor.",
      itemId: 18495,
    },
    {
      slot: "Ring",
      name: "Naglering",
      defense: 5,
      how: "Golem Lord Argelmach in Blackrock Depths drops it about 1 time in 5. It replaces the Ring of Protection, so you give up 90 armor.",
      itemId: 11669,
    },
  ],
  maxTotal: 401,
  verdict:
    "You cannot reach 440 before raids: the most this gear gives is 401, and raid gear closes the rest. At 359 a raid boss lands a critical hit on about 3 attacks in 100, at 401 on about 3 in 200. Raid tanks start below 440 and healers plan for it, so Stamina still comes first. Take the Wild Leather Armor Kits and the Feralheart Grips and Waistguard first: they cost you the least.",
};
