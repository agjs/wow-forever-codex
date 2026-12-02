// Forever Codex guide data. The website and the addon are both built from this package.
// Quests, quest givers and rewards: Wowhead Forever quest tooltips (nether) and quest pages, read 2026-12-02.
// Deathmist item ids and stats: nether item tooltips (226905 to 226912). Mokvar's Horde quests are 8919, 8943, 9021
// and 9012; the Alliance versions go to Deliana in Ironforge. Goal ids share the level 60 plan's saved ticks.
import type { EndgamePlan } from "../../endgame/endgame.types.ts";

/**
 * The Deathmist set, step by step: the eight Dreadmist pieces to collect, then Mokvar's quest chain that turns them
 * into Deathmist pieces.
 */
export const deathmistGuide: EndgamePlan = {
  phases: [
    {
      key: "dreadmist",
      title: "Collect the eight Dreadmist pieces",
      focus:
        "Dreadmist is the Warlock dungeon set. Each Deathmist piece is made by handing in the Dreadmist piece for the same slot, so you need all eight: Bracers, Belt, Wraps, Sandals, Leggings, Mantle, Mask and Robe. Keep them in your bank until the quest asks for them.",
      goals: [
        {
          id: "wl-dm-pieces",
          text: "Collect the eight Dreadmist pieces",
          detail: "Bracers, Belt, Wraps, Sandals, Leggings, Mantle, Mask and Robe.",
        },
      ],
    },
    {
      key: "bracers",
      title: "Part 1: the bracers",
      focus: "The chain starts with Mokvar in Grommash Hold, Orgrimmar, at (34.6, 37.6).",
      goals: [
        {
          id: "wl-dm-earnest-proposition",
          text: "An Earnest Proposition: get Deathmist Bracers",
          detail:
            "Mokvar gives this quest. Bring him Dreadmist Bracers, 15 Silithus Venom Samples and 20 gold. The venom samples drop from creatures in Silithus. The reward is Deathmist Bracers.",
          questId: 8919,
          itemId: 226907,
        },
      ],
    },
    {
      key: "belt-gloves",
      title: "Part 2: the belt and gloves",
      focus:
        "Mokvar sends you to Mux Manascrambler, a goblin in Gadgetzan, Tanaris, at (52.4, 27.2). This part needs no dungeon. Buy the materials at the Auction House before you fly to Gadgetzan.",
      goals: [
        {
          id: "wl-dm-supernatural-device",
          text: "A Supernatural Device",
          detail: "Mokvar gives you a Sealed Venom Container. Take it to Mux Manascrambler in Gadgetzan.",
          questId: 8923,
        },
        {
          id: "wl-dm-ectoplasmic-distiller",
          text: "The Ectoplasmic Distiller",
          detail:
            "Bring Mux 1 Delicate Arcanite Converter, 4 Greater Eternal Essence, 10 Stonescale Oil, 25 Volcanic Ash and 40 gold.",
          questId: 8921,
        },
        {
          id: "wl-dm-hunting-for-ectoplasm",
          text: "Hunting for Ectoplasm",
          detail:
            "Use the Ectoplasmic Distiller near incorporeal undead to collect 12 Scorched Ectoplasms in Silithus, 12 Frozen Ectoplasms in Winterspring and 12 Stable Ectoplasms in the Eastern Plaguelands. Bring them and the Distiller back to Mux.",
          questId: 8924,
        },
        {
          id: "wl-dm-portable-power-source",
          text: "A Portable Power Source",
          detail:
            "Kill Magma Lord Bokk in the Burning Steppes, around (36, 57), take his Magma Core and bring it to Mux.",
          questId: 8925,
        },
        {
          id: "wl-dm-shifty-merchant",
          text: "A Shifty Merchant",
          detail:
            "Buy a Fel Elemental Rod from Vi'el, an imp in a cave at the entrance of Darkwhisper Gorge in southern Winterspring, at (58.8, 78.4). Bring it to Mux.",
          questId: 8928,
        },
        {
          id: "wl-dm-return-to-mokvar",
          text: "Return to Mokvar",
          detail: "Mux gives you the Extra-Dimensional Ghost Revealer. Take it to Mokvar in Orgrimmar.",
          questId: 8978,
        },
        {
          id: "wl-dm-just-compensation",
          text: "Just Compensation: get Deathmist Belt and Deathmist Wraps",
          detail:
            "Give Mokvar a Dreadmist Belt and a set of Dreadmist Wraps. The reward is Deathmist Belt and Deathmist Wraps.",
          questId: 8943,
          itemId: 226905,
        },
      ],
    },
    {
      key: "boots-legs-shoulders",
      title: "Part 3: the sandals, leggings and mantle",
      focus:
        "This part needs dungeon groups for Stratholme, Dire Maul and Blackrock Depths. Anthion Harmon is a ghost outside the Stratholme entrance in the Eastern Plaguelands, at (26, 11.5). You only see him while the Extra-Dimensional Ghost Revealer is active, so use it there.",
      goals: [
        {
          id: "wl-dm-in-search-of-anthion",
          text: "In Search of Anthion",
          detail:
            "Mokvar gives this quest. Use the Extra-Dimensional Ghost Revealer at the entrance to Stratholme and speak with the ghost of Anthion Harmon.",
          questId: 8930,
        },
        {
          id: "wl-dm-dead-mans-plea",
          text: "Dead Man's Plea",
          detail: "Go into Stratholme and rescue Ysida Harmon from Baron Rivendare, the last boss of the undead side.",
          questId: 8945,
        },
        {
          id: "wl-dm-proof-of-life",
          text: "Proof of Life",
          detail: "Ysida gives you her locket. Take it to Anthion outside Stratholme.",
          questId: 8946,
        },
        {
          id: "wl-dm-anthions-strange-request",
          text: "Anthion's Strange Request",
          detail:
            "Bring Anthion 3 Dark Iron Bars, 20 Enchanted Leather, 3 Mooncloth and 4 Cured Rugged Hides. You make Cured Rugged Hides yourself with Leatherworking. Buy the rest at the Auction House.",
          questId: 8947,
        },
        {
          id: "wl-dm-anthions-old-friend",
          text: "Anthion's Old Friend",
          detail:
            "Take the unfinished Banner of Provocation to Falrin Treeshaper in the Athenaeum, the library of Dire Maul.",
          questId: 8948,
        },
        {
          id: "wl-dm-falrins-vendetta",
          text: "Falrin's Vendetta",
          detail: "Collect 25 Ogre Warbeads from ogres in Dire Maul or Blackrock Spire and bring them to Falrin.",
          questId: 8949,
        },
        {
          id: "wl-dm-instigators-enchantment",
          text: "The Instigator's Enchantment",
          detail: "Bring Falrin 1 Jeering Spectre's Essence, 4 Dark Runes and 8 Large Brilliant Shards.",
          questId: 8950,
        },
        {
          id: "wl-dm-the-challenge",
          text: "The Challenge",
          detail:
            "In Blackrock Depths, go to the Ring of the Law (the arena) and plant the Banner of Provocation in its center while High Justice Grimstone sentences you. Theldren and his gladiators appear: kill them, loot the amulet piece and bring it to Anthion.",
          questId: 9015,
        },
        {
          id: "wl-dm-anthions-parting-words",
          text: "Anthion's Parting Words: get Deathmist Sandals, Leggings and Mantle",
          detail:
            "Bring Mokvar your Dreadmist Sandals, Dreadmist Leggings and Dreadmist Mantle. The reward is Deathmist Sandals, Deathmist Leggings and Deathmist Mantle.",
          questId: 9021,
          itemId: 226908,
        },
      ],
    },
    {
      key: "head-chest",
      title: "Part 4: the mask and robe",
      focus:
        "The last part is the longest. Bodley is a ghost inside Blackrock Mountain, near the entrance to Blackrock Spire. Like Anthion, he only shows while the Ghost Revealer is active. You summon and kill three bosses with a brazier he gives you. The last one is Lord Valthalak, in Blackrock Spire.",
      goals: [
        {
          id: "wl-dm-bodleys-unfortunate-fate",
          text: "Bodley's Unfortunate Fate",
          detail:
            "Mokvar gives this quest. Go to Blackrock Mountain, use the Ghost Revealer near the Blackrock Spire entrance and talk to Bodley.",
          questId: 8960,
        },
        {
          id: "wl-dm-three-kings-of-flame",
          text: "Three Kings of Flame",
          detail:
            "Bring Bodley the Incendicite of Incendius (Lord Incendius in Blackrock Depths), the Ember of Emberseer (Pyroguard Emberseer in Upper Blackrock Spire), the Ash of Asharell and a Hallowed Brazier.",
          questId: 8961,
        },
        {
          id: "wl-dm-alcaz-island",
          text: "I See Alcaz Island In Your Future...",
          detail: "Collect 20 Bloodkelp from the Strashaz naga on Alcaz Island and bring it to Bodley.",
          questId: 8970,
        },
        {
          id: "wl-dm-components-of-importance",
          text: "Components of Importance",
          detail:
            "Bodley asks for one of four items, chosen at random: Druidical Remains, a Starbreeze Village Relic, a Brilliant Sword of Zealotry or Soul Ashes of the Banished. Your quest log says which one.",
          questId: 8962,
        },
        {
          id: "wl-dm-left-piece",
          text: "The Left Piece of Lord Valthalak's Amulet",
          detail:
            "Bodley gives you a Brazier of Beckoning. Use it to summon one boss, named in your quest log, and kill it with a group: Mor Grayhoof in Blackrock Spire, Isalien in Dire Maul, Jarien and Sothos in Stratholme, or Kormok in Scholomance. Bring the amulet piece and the brazier to Bodley.",
          questId: 8966,
        },
        {
          id: "wl-dm-more-components",
          text: "More Components of Importance",
          detail: "Bodley asks for another of the same four items. Your quest log says which one.",
          questId: 8985,
        },
        {
          id: "wl-dm-right-piece",
          text: "The Right Piece of Lord Valthalak's Amulet",
          detail:
            "Summon and kill a second boss from the same list with the Brazier of Beckoning. Bring the recombined amulet and the brazier to Bodley.",
          questId: 8989,
        },
        {
          id: "wl-dm-final-preparations",
          text: "Final Preparations",
          detail: "Bring Bodley 40 Blackrock Bracers and a Flask of Supreme Power.",
          questId: 8994,
        },
        {
          id: "wl-dm-mea-culpa",
          text: "Mea Culpa, Lord Valthalak",
          detail:
            "In Blackrock Spire, use the Brazier of Beckoning to summon Lord Valthalak. Kill him, use Lord Valthalak's Amulet on his corpse, then give the amulet to his spirit.",
          questId: 8995,
        },
        {
          id: "wl-dm-return-to-bodley",
          text: "Return to Bodley",
          detail: "Give the Brazier of Beckoning back to Bodley inside Blackrock Mountain.",
          questId: 8996,
        },
        {
          id: "wl-dm-back-to-the-beginning",
          text: "Back to the Beginning",
          detail: "Talk to Mokvar in Grommash Hold, Orgrimmar.",
          questId: 8998,
        },
        {
          id: "wl-dm-saving-the-best",
          text: "Saving the Best for Last: get Deathmist Mask and Deathmist Robe",
          detail:
            "Give Mokvar your Dreadmist Mask and Dreadmist Robe. The reward is Deathmist Mask and Deathmist Robe. The set is complete once you have all eight pieces.",
          questId: 9012,
          itemId: 226909,
        },
      ],
    },
  ],
  sources: [
    {
      title: "Wowhead Forever: An Earnest Proposition (Horde, Mokvar)",
      url: "https://www.wowhead.com/forever/quest=8919",
    },
    {
      title: "Wowhead Forever: Just Compensation (Horde, Mokvar)",
      url: "https://www.wowhead.com/forever/quest=8943",
    },
    {
      title: "Wowhead Forever: Anthion's Parting Words (Horde, Mokvar)",
      url: "https://www.wowhead.com/forever/quest=9021",
    },
    {
      title: "Wowhead Forever: Saving the Best for Last (Horde, Mokvar)",
      url: "https://www.wowhead.com/forever/quest=9012",
    },
    {
      title: "Wowhead Forever: Deathmist Raiment item set",
      url: "https://www.wowhead.com/forever/item-set=1681",
    },
  ],
};
