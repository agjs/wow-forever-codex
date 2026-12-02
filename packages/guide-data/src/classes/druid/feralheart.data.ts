// Forever Codex guide data. The website and the addon are both built from this package.
// Quests, quest givers, map coordinates, drops and item stats: Wowhead's Forever database (November 30, 2026).
import type { EndgamePlan } from "../../endgame/endgame.types.ts";

/**
 * The Feralheart set, step by step: the blue Wildheart pieces to collect, then Mokvar's quest chain that
 * turns them into the Feralheart pieces. Goal ids share the level 60 plan's saved ticks, so never rename one.
 */
export const feralheartGuide: EndgamePlan = {
  phases: [
    {
      key: "wildheart",
      title: "Collect the eight Wildheart pieces",
      focus:
        "Wildheart is the blue druid dungeon set. Every Feralheart piece is made by handing in the Wildheart piece for the same slot, so you need all eight. The bracers, belt and gloves can be traded: buy them at the Auction House. The other five bind to you when you loot them, so you have to win them in the dungeon. You do not have to wear them, keep them in your bank.",
      goals: [
        {
          id: "fh-wh-bracers",
          text: "Wildheart Bracers (needed first)",
          detail:
            "Buy them at the Auction House. They drop from ordinary enemies in Stratholme, most often Shrieking Banshees.",
        },
        {
          id: "fh-wh-belt",
          text: "Wildheart Belt",
          detail:
            "Buy it at the Auction House, or kill Quartermaster Zigris in Lower Blackrock Spire, who drops it about 1 time in 10.",
        },
        {
          id: "fh-wh-gloves",
          text: "Wildheart Gloves",
          detail:
            "Buy them at the Auction House, or kill The Unforgiven in Stratholme, who drops them about 1 time in 6.",
        },
        {
          id: "fh-wh-boots",
          text: "Wildheart Boots",
          detail: "Mother Smolderweb in Lower Blackrock Spire drops them about 1 time in 7.",
        },
        {
          id: "fh-wh-spaulders",
          text: "Wildheart Spaulders",
          detail: "Gizrul the Slavener in Lower Blackrock Spire drops them about 1 time in 5.",
        },
        {
          id: "fh-wh-kilt",
          text: "Wildheart Kilt",
          detail: "Baron Rivendare, the last boss of Stratholme's undead side, drops it about 1 time in 11.",
        },
        {
          id: "fh-wh-cowl",
          text: "Wildheart Cowl",
          detail: "Darkmaster Gandling, the last boss of Scholomance, drops it about 1 time in 11.",
        },
        {
          id: "fh-wh-vest",
          text: "Wildheart Vest",
          detail: "General Drakkisath, the last boss of Upper Blackrock Spire, drops it about 1 time in 10.",
        },
      ],
    },
    {
      key: "bracers",
      title: "Part 1: the bracers",
      focus:
        "The chain starts with Mokvar, an orc in Grommash Hold in Orgrimmar's Valley of Wisdom, at (34.6, 37.6) on the Orgrimmar map. He stands in the same hall as Thrall. You need level 58. Feralheart pieces come in several versions for healers, casters, cats and bears. The bear versions are the ones named in this guide: pick those when a quest lets you choose a reward.",
      goals: [
        {
          id: "fh-earnest-proposition",
          text: "An Earnest Proposition: get Feralheart Wristguards",
          detail:
            "Mokvar gives this quest. Bring him Wildheart Bracers, 15 Silithus Venom Samples and 20 gold. The venom samples drop from creatures in Silithus. Choose Feralheart Wristguards as your reward.",
          questId: 8913,
          itemId: 226796,
        },
      ],
    },
    {
      key: "belt-gloves",
      title: "Part 2: the belt and gloves",
      focus:
        "Mokvar sends you to Mux Manascrambler, a goblin in Gadgetzan, Tanaris, at (52.4, 27.2). Mux builds a device that lets you see ghosts, and you pay for the parts. This part needs no dungeon. Buy the materials at the Auction House before you fly to Gadgetzan.",
      goals: [
        {
          id: "fh-supernatural-device",
          text: "A Supernatural Device",
          detail: "Mokvar gives you a Sealed Venom Container. Take it to Mux Manascrambler in Gadgetzan.",
          questId: 8923,
        },
        {
          id: "fh-ectoplasmic-distiller",
          text: "The Ectoplasmic Distiller",
          detail:
            "Bring Mux 1 Delicate Arcanite Converter, 4 Greater Eternal Essence, 10 Stonescale Oil, 25 Volcanic Ash and 40 gold.",
          questId: 8921,
        },
        {
          id: "fh-hunting-for-ectoplasm",
          text: "Hunting for Ectoplasm",
          detail:
            "Use the Ectoplasmic Distiller near ghosts (the quest calls them incorporeal undead) to collect 12 Scorched Ectoplasms in Silithus, 12 Frozen Ectoplasms in Winterspring and 12 Stable Ectoplasms in the Eastern Plaguelands. Bring them and the Distiller back to Mux.",
          questId: 8924,
        },
        {
          id: "fh-portable-power-source",
          text: "A Portable Power Source",
          detail:
            "Kill Magma Lord Bokk in the Burning Steppes, around (36, 57), take his Magma Core and bring it to Mux.",
          questId: 8925,
        },
        {
          id: "fh-shifty-merchant",
          text: "A Shifty Merchant",
          detail:
            "Buy a Fel Elemental Rod from Vi'el, an imp in a cave at the entrance of Darkwhisper Gorge in southern Winterspring, at (58.8, 78.4). Bring it to Mux.",
          questId: 8928,
        },
        {
          id: "fh-return-to-mokvar",
          text: "Return to Mokvar",
          detail:
            "Mux gives you the Extra-Dimensional Ghost Revealer. Take it to Mokvar in Orgrimmar. Keep it afterwards: you need it for the rest of the chain.",
          questId: 8978,
        },
        {
          id: "fh-just-compensation",
          text: "Just Compensation: get Feralheart Waistguard and Feralheart Grips",
          detail:
            "Give Mokvar a Wildheart Belt and Wildheart Gloves. The Feralheart Grips have +7 Defense and 1% dodge, the Waistguard has +7 Defense.",
          questId: 8927,
          itemId: 226802,
        },
      ],
    },
    {
      key: "boots-legs-shoulders",
      title: "Part 3: the boots, legs and shoulders",
      focus:
        "This part needs dungeon groups for Stratholme, Dire Maul and Blackrock Depths. Anthion Harmon is a ghost outside the Stratholme entrance in the Eastern Plaguelands, at (26, 11.5). You only see him while the Extra-Dimensional Ghost Revealer is active, so use it there.",
      goals: [
        {
          id: "fh-in-search-of-anthion",
          text: "In Search of Anthion",
          detail:
            "Mokvar gives this quest. Use the Extra-Dimensional Ghost Revealer at the entrance to Stratholme and talk to the ghost of Anthion Harmon.",
          questId: 8930,
        },
        {
          id: "fh-dead-mans-plea",
          text: "Dead Man's Plea",
          detail: "Go into Stratholme and rescue Ysida Harmon from Baron Rivendare, the last boss of the undead side.",
          questId: 8945,
        },
        {
          id: "fh-proof-of-life",
          text: "Proof of Life",
          detail: "Ysida gives you her locket. Take it to Anthion outside Stratholme.",
          questId: 8946,
        },
        {
          id: "fh-anthions-strange-request",
          text: "Anthion's Strange Request",
          detail:
            "Bring Anthion 3 Dark Iron Bars, 20 Enchanted Leather, 3 Mooncloth and 4 Cured Rugged Hides. You make Cured Rugged Hides yourself with Leatherworking. Buy the rest at the Auction House.",
          questId: 8947,
        },
        {
          id: "fh-anthions-old-friend",
          text: "Anthion's Old Friend",
          detail:
            "Take the unfinished Banner of Provocation to Falrin Treeshaper in the Athenaeum, the library of Dire Maul.",
          questId: 8948,
        },
        {
          id: "fh-falrins-vendetta",
          text: "Falrin's Vendetta",
          detail: "Collect 25 Ogre Warbeads from ogres in Dire Maul or Blackrock Spire and bring them to Falrin.",
          questId: 8949,
        },
        {
          id: "fh-instigators-enchantment",
          text: "The Instigator's Enchantment",
          detail: "Bring Falrin 1 Jeering Spectre's Essence, 4 Dark Runes and 8 Large Brilliant Shards.",
          questId: 8950,
        },
        {
          id: "fh-the-challenge",
          text: "The Challenge",
          detail:
            "In Blackrock Depths, go to the Ring of the Law (the arena) and plant the Banner of Provocation in its center while High Justice Grimstone sentences you. Theldren and his gladiators appear: kill them, loot the amulet piece and bring it to Anthion.",
          questId: 9015,
        },
        {
          id: "fh-anthions-parting-words",
          text: "Anthion's Parting Words: get Feralheart Treads, Legguards and Pauldrons",
          detail: "Bring Mokvar your Wildheart Boots, Wildheart Kilt and Wildheart Spaulders.",
          questId: 9016,
          itemId: 226799,
        },
      ],
    },
    {
      key: "head-chest",
      title: "Part 4: the head and chest",
      focus:
        "The last part is the longest. Bodley is a ghost inside Blackrock Mountain, near the entrance to Blackrock Spire. Like Anthion, he only shows while the Ghost Revealer is active. You summon and kill three bosses with a brazier he gives you. The last one is Lord Valthalak, in Blackrock Spire.",
      goals: [
        {
          id: "fh-bodleys-unfortunate-fate",
          text: "Bodley's Unfortunate Fate",
          detail:
            "Mokvar gives this quest. Go to Blackrock Mountain, use the Ghost Revealer near the Blackrock Spire entrance and talk to Bodley.",
          questId: 8960,
        },
        {
          id: "fh-three-kings-of-flame",
          text: "Three Kings of Flame",
          detail:
            "Bring Bodley the Incendicite of Incendius (Lord Incendius in Blackrock Depths), the Ember of Emberseer (Pyroguard Emberseer in Upper Blackrock Spire), the Ash of Asharell and a Hallowed Brazier.",
          questId: 8961,
        },
        {
          id: "fh-alcaz-island",
          text: "I See Alcaz Island In Your Future...",
          detail: "Collect 20 Bloodkelp from the Strashaz naga on Alcaz Island and bring it to Bodley.",
          questId: 8970,
        },
        {
          id: "fh-components-of-importance",
          text: "Components of Importance",
          detail:
            "Bodley asks for one of four items, chosen at random: Druidical Remains, a Starbreeze Village Relic, a Brilliant Sword of Zealotry or Soul Ashes of the Banished. Your quest log says which one.",
          questId: 8962,
        },
        {
          id: "fh-left-piece",
          text: "The Left Piece of Lord Valthalak's Amulet",
          detail:
            "Bodley gives you a Brazier of Beckoning. Use it to summon one boss, named in your quest log, and kill it with a group: Mor Grayhoof in Blackrock Spire, Isalien in Dire Maul, Jarien and Sothos in Stratholme, or Kormok in Scholomance. Bring the amulet piece and the brazier to Bodley.",
          questId: 8966,
        },
        {
          id: "fh-more-components",
          text: "More Components of Importance",
          detail: "Bodley asks for another of the same four items. Your quest log says which one.",
          questId: 8985,
        },
        {
          id: "fh-right-piece",
          text: "The Right Piece of Lord Valthalak's Amulet",
          detail:
            "Summon and kill a second boss from the same list with the Brazier of Beckoning. Bring the recombined amulet and the brazier to Bodley.",
          questId: 8989,
        },
        {
          id: "fh-final-preparations",
          text: "Final Preparations",
          detail: "Bring Bodley 40 Blackrock Bracers and a Flask of Supreme Power.",
          questId: 8994,
        },
        {
          id: "fh-mea-culpa",
          text: "Mea Culpa, Lord Valthalak",
          detail:
            "In Blackrock Spire, use the Brazier of Beckoning to summon Lord Valthalak. Kill him, use Lord Valthalak's Amulet on his corpse, then give the amulet to his spirit.",
          questId: 8995,
        },
        {
          id: "fh-return-to-bodley",
          text: "Return to Bodley",
          detail: "Give the Brazier of Beckoning back to Bodley inside Blackrock Mountain.",
          questId: 8996,
        },
        {
          id: "fh-back-to-the-beginning",
          text: "Back to the Beginning",
          detail: "Talk to Mokvar in Grommash Hold, Orgrimmar.",
          questId: 8998,
        },
        {
          id: "fh-saving-the-best",
          text: "Saving the Best for Last: get Feralheart Faceguard and Feralheart Armor",
          detail: "Give Mokvar your Wildheart Cowl and Wildheart Vest. The set is complete.",
          questId: 9007,
          itemId: 226804,
        },
      ],
    },
  ],
  sources: [
    {
      title: "Wowhead Forever: An Earnest Proposition",
      url: "https://www.wowhead.com/forever/quest=8913/an-earnest-proposition",
    },
    {
      title: "Wowhead Forever: Feralheart Raiment",
      url: "https://www.wowhead.com/forever/item-set=1667/feralheart-raiment",
    },
    {
      title: "Wowhead Forever: Mokvar",
      url: "https://www.wowhead.com/forever/npc=16012/mokvar",
    },
  ],
};
