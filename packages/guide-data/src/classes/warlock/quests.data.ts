// Forever Codex guide data. The website and the addon are both built from this package.
// Demon class quests, checked on Wowhead's Forever quest pages and quest tooltips (quest ids in each entry).
// The Felsteed, Infernal and Dreadsteed chains are left out: their givers and steps are not all checked yet.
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
      start: "Gan'rul Bloodeye in Orgrimmar (Horde).",
      steps: [
        "Speak to Strahad Farsan in Ratchet (quest 2996).",
        "Retrieve the Moldy Tome and Tattered Manuscript for Jorah Annison in the Undercity (quest 1803).",
        "Using the Tome of the Cabal, summon and subdue a felhunter, then return the Tome of the Cabal to Strahad Farsan in Ratchet (quest 1795).",
      ],
      reward: "Summon Felhunter.",
      required: true,
      note: "Wowhead's series for quest 1803 also lists two variant quests (1801 and 1805). This guide has not checked them.",
      origin: "forever",
    },
  ],
  sources: [
    {
      title: "Wowhead Forever quests 1506 to 1513, 1795, 1803, 2996",
      url: "https://www.wowhead.com/forever/quest=1506",
    },
  ],
};

/** No Warlock spell is known to be removed from WoW: Forever yet. */
export const removedSpells = [] as const;
