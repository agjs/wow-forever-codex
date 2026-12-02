// Forever Codex guide data. The website and the addon are both built from this package.
// Grimoire item ids, names, ranks and required levels: Wowhead's Forever item tooltips (nether), read 2026-12-02.
// Buy price and vendor: Grimoire of Firebolt (Rank 2) only, from its Wowhead sold-by listing and the vendor's tooltip.
// The trainer statements come from the Warlock leveling guide (Zephan).
import type { DemonAbilities, DemonGrimoire } from "../../trainer/trainer.types.ts";

const kurgul = { name: "Kurgul", where: "Orgrimmar (47.5, 47.2)", price: "90 copper" } as const;

const grimoires: readonly DemonGrimoire[] = [
  {
    itemId: 16321,
    name: "Grimoire of Blood Pact (Rank 1)",
    demon: "Imp",
    ability: "Blood Pact",
    rank: 1,
    requiredLevel: 4,
  },
  {
    itemId: 16302,
    name: "Grimoire of Firebolt (Rank 2)",
    demon: "Imp",
    ability: "Firebolt",
    rank: 2,
    requiredLevel: 8,
    vendor: kurgul,
  },
  {
    itemId: 16326,
    name: "Grimoire of Fire Shield (Rank 1)",
    demon: "Imp",
    ability: "Fire Shield",
    rank: 1,
    requiredLevel: 14,
  },
  {
    itemId: 16331,
    name: "Grimoire of Phase Shift",
    demon: "Imp",
    ability: "Phase Shift",
    rank: null,
    requiredLevel: 12,
  },
  {
    itemId: 16351,
    name: "Grimoire of Sacrifice (Rank 1)",
    demon: "Voidwalker",
    ability: "Sacrifice",
    rank: 1,
    requiredLevel: 16,
  },
  {
    itemId: 16357,
    name: "Grimoire of Consume Shadows (Rank 1)",
    demon: "Voidwalker",
    ability: "Consume Shadows",
    rank: 1,
    requiredLevel: 18,
  },
  {
    itemId: 16346,
    name: "Grimoire of Torment (Rank 2)",
    demon: "Voidwalker",
    ability: "Torment",
    rank: 2,
    requiredLevel: 20,
  },
  {
    itemId: 16363,
    name: "Grimoire of Suffering (Rank 1)",
    demon: "Voidwalker",
    ability: "Suffering",
    rank: 1,
    requiredLevel: 24,
  },
  {
    itemId: 16375,
    name: "Grimoire of Soothing Kiss (Rank 1)",
    demon: "Succubus",
    ability: "Soothing Kiss",
    rank: 1,
    requiredLevel: 22,
  },
  {
    itemId: 16379,
    name: "Grimoire of Seduction",
    demon: "Succubus",
    ability: "Seduction",
    rank: null,
    requiredLevel: 26,
  },
  {
    itemId: 16368,
    name: "Grimoire of Lash of Pain (Rank 2)",
    demon: "Succubus",
    ability: "Lash of Pain",
    rank: 2,
    requiredLevel: 28,
  },
  {
    itemId: 16380,
    name: "Grimoire of Lesser Invisibility",
    demon: "Succubus",
    ability: "Lesser Invisibility",
    rank: null,
    requiredLevel: 32,
  },
  {
    itemId: 16384,
    name: "Grimoire of Tainted Blood (Rank 1)",
    demon: "Felhunter",
    ability: "Tainted Blood",
    rank: 1,
    requiredLevel: 32,
  },
  {
    itemId: 16388,
    name: "Grimoire of Spell Lock (Rank 1)",
    demon: "Felhunter",
    ability: "Spell Lock",
    rank: 1,
    requiredLevel: 36,
  },
  {
    itemId: 16381,
    name: "Grimoire of Devour Magic (Rank 2)",
    demon: "Felhunter",
    ability: "Devour Magic",
    rank: 2,
    requiredLevel: 38,
  },
  {
    itemId: 16390,
    name: "Grimoire of Paranoia",
    demon: "Felhunter",
    ability: "Paranoia",
    rank: null,
    requiredLevel: 42,
  },
  {
    itemId: 4213,
    name: "Grimoire of Doom",
    demon: "Doomguard",
    ability: "Ritual of Doom",
    rank: null,
    requiredLevel: 60,
  },
];

export const demonAbilities: DemonAbilities = {
  intro:
    "Demon Trainers stand next to the Warlock trainers in every zone except Swamp of Sorrows. The Demon Trainers in the starting zones and the nearby towns sell only the Imp and Voidwalker grimoires, so buy the rest in a capital city.",
  grimoires,
  sources: [
    {
      title: "Wowhead Forever: Warlock leveling guide (Demon Grimoires and trainers)",
      url: "https://www.wowhead.com/forever/guide/classes/warlock/leveling-guide",
    },
    { title: "Wowhead Forever: Grimoire of Firebolt (Rank 2)", url: "https://www.wowhead.com/forever/item=16302" },
  ],
};
