// Forever Codex guide data. The website and the addon are both built from this package.
// Demon class quests, checked on Wowhead's Forever quest pages and quest tooltips (quest ids in each entry).
// Quest-giver coordinates: Wowhead's Forever NPC tooltips (nether), read 2026-12-02.
import type { ClassQuests } from "../../trainer/trainer.types.ts";

export const classQuests: ClassQuests = {
  quests: [
    {
      level: 10,
      name: "Voidwalker",
      questId: 1506,
      start: "Ophek in Durotar (54.2, 41.2).",
      steps: [
        "Speak with Gan'rul Bloodeye in Orgrimmar (48.2, 45.4) (quest 1506).",
        "Retrieve the Tablet of Verga for Gan'rul Bloodeye (quest 1501).",
        "Use the Glyphs of Summoning to summon and subdue a voidwalker, then return the glyphs to Gan'rul Bloodeye (quest 1504).",
      ],
      reward: "Summon Voidwalker: your first demon. It holds enemies for you until level 20.",
      required: true,
      note: "Three quests in a row. The demon is summoned by the last one.",
      origin: "forever",
    },
    {
      level: 20,
      name: "Succubus",
      questId: 1507,
      start: "Gan'rul Bloodeye in Orgrimmar (Horde).",
      steps: [
        "Speak with Cazul in the Cleft of Shadow (quest 1507).",
        "Speak with Zankaja in Orgrimmar (quest 1508).",
        "Speak with Gazrog at the Crossroads (quest 1509).",
        "Speak with Ken'zigla at the Malaka'jin (quest 1510).",
        "Bring Ken'zigla's Draught to Grunt Logmar at Camp Taurajo (quest 1511).",
        "Bring Ken'zigla's Draught to Dogran in the Barrens (quest 1515).",
        "Bring the Dirt-caked Pendant to Gan'rul Bloodeye in Orgrimmar (quest 1512).",
        "Using Dogran's Pendant, summon and subdue a succubus, then return Dogran's Pendant to Gan'rul Bloodeye (quest 1513).",
      ],
      reward: "Summon Succubus (the Sayaad, from level 20).",
      required: true,
      note: "Eight quests in a row, from Orgrimmar to the Barrens and back.",
      origin: "forever",
    },
    {
      level: 30,
      name: "Felhunter",
      questId: 2996,
      start: "Strahad Farsan in Ratchet (62.5, 35.5).",
      steps: [
        "Speak to Strahad Farsan in Ratchet (quest 2996).",
        "Speak with Jorah Annison in the Undercity (76.2, 37.0) (quest 1801).",
        "Retrieve the Moldy Tome and Tattered Manuscript for Jorah Annison in the Undercity (quest 1803).",
        "Bring the Reconstructed Tome and 3 Rods of Channeling to Strahad Farsan in Ratchet (quest 1805).",
        "Using the Tome of the Cabal, summon and subdue a felhunter, then return the Tome of the Cabal to Strahad Farsan in Ratchet (quest 1795).",
      ],
      reward: "Summon Felhunter.",
      required: true,
      note: "Five quests from Ratchet to the Undercity and back. Quest 1795 is the one that summons the felhunter.",
      origin: "forever",
    },
    {
      level: 40,
      name: "Felsteed",
      questId: 4490,
      start: "Strahad Farsan in Ratchet (62.5, 35.5).",
      steps: ["Speak to Strahad Farsan in Ratchet to learn the ability to summon a Felsteed (quest 4490)."],
      reward: "Summon Felsteed: the Warlock's mount from level 40.",
      required: true,
      note: "Horde quests 3631 (from Zevrost, a Warlock trainer in Orgrimmar at (48.3, 45.5)) and 4489 (from Kaal Soulreaper, a Warlock trainer in the Undercity at (85.7, 15.6)) also ask you to speak to Strahad Farsan.",
      origin: "forever",
    },
    {
      level: 50,
      name: "Infernal",
      questId: 7601,
      start: "Niby the Almighty in Felwood (41.5, 44.8).",
      steps: [
        "Speak with Impsy in Felwood (41.5, 44.8) (quest 7601).",
        "Recover one Flawless Fel Essence from each of three places: Azshara, Jaedenar and the Dark Portal. Return them to Impsy (quest 7602).",
        "Search Shatter Scar Vale in Felwood for the remains of Kroshius, summon him with Fel Fire, slay him, and return Kroshius' Infernal Core to Niby the Almighty (quest 7603).",
      ],
      reward: "The chain ends with Kroshius' Infernal Core, handed to Niby the Almighty.",
      required: true,
      note: "Kroshius' Infernal Core (quest 7603) is listed at level 55.",
      origin: "forever",
    },
    {
      level: 60,
      name: "Dreadsteed",
      questId: 7623,
      start: "Gorzeeki Wildeyes in the Burning Steppes (12.5, 31.5).",
      steps: [
        "Purchase Shadowy Potions from Gorzeeki Wildeyes in the Burning Steppes. Use the potions to travel through Jaedenar, and speak with Lord Banehollow in Felwood (quest 7623).",
        "Confront Ulathek, then bring The Traitor's Heart to Lord Banehollow in Jaedenar (quest 7624).",
        "Purchase Xorothian Stardust from Ur'dan, then bring it to Gorzeeki Wildeyes (quest 7625).",
        "Bring 3 Arcanite Bars to Gorzeeki Wildeyes (quest 7630).",
        "Bring the Imp in a Jar to the alchemy lab in the Scholomance. After the parchment is created, return the jar to Gorzeeki Wildeyes (quest 7629).",
        "Read Mor'zul's Instructions, summon a Xorothian Dreadsteed, defeat it, then bind its spirit to you (quest 7631).",
      ],
      reward: "The Dreadsteed of Xoroth: the level 60 epic mount.",
      required: true,
      note: "Six quests, all at level 60. Mor'zul Bloodbringer gives the last one, in the Burning Steppes.",
      origin: "forever",
    },
  ],
  sources: [
    { title: "Wowhead Forever quest 1506", url: "https://www.wowhead.com/forever/quest=1506" },
    { title: "Wowhead Forever quest 2996", url: "https://www.wowhead.com/forever/quest=2996" },
    { title: "Wowhead Forever quest 4490", url: "https://www.wowhead.com/forever/quest=4490" },
    { title: "Wowhead Forever quest 7601", url: "https://www.wowhead.com/forever/quest=7601" },
    { title: "Wowhead Forever quest 7623", url: "https://www.wowhead.com/forever/quest=7623" },
  ],
};

/** No Warlock spell is known to be removed from WoW: Forever yet. */
export const removedSpells = [] as const;
