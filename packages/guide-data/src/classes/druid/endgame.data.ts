// Forever Codex guide data. The website and the addon are both built from this package.
// Items, sources and quest givers: Wowhead's Forever database and its Feral Druid tank guides (November 26, 2026).
import type { EndgamePlan } from "../../endgame/endgame.types.ts";

export const endgamePlan: EndgamePlan = {
  phases: [
    {
      key: "mount",
      title: "Epic mount and Rugged Leather",
      focus:
        "Do this first. A faster mount shortens every trip after it, and the leather you skin on the way pays for the mount and feeds Leatherworking.",
      goals: [
        {
          id: "mount-riding",
          text: "Buy Journeyman Riding for 1,000 gold",
          detail: "Sold by your race's riding trainer. It makes your mount much faster.",
        },
        {
          id: "mount-skinning",
          text: "Raise Skinning to 300",
          detail:
            "You can skin a creature when your Skinning is 5 times its level, so level 58 creatures need 290. Skinning the creatures below gets you there.",
          skill: { name: "Skinning", rank: 300 },
        },
        {
          id: "mount-yetis",
          text: "Skin Ice Thistle yetis in Winterspring",
          detail:
            "The best spot to farm alone. Go to the Ice Thistle Hills, the yeti hills and cave just southeast of Everlook, around (68, 41) on the map. Ice Thistle Matriarchs and Patriarchs (levels 56 to 58) give Rugged Leather on about 8 skins out of 10, the plain Ice Thistle Yetis on about half.",
        },
        {
          id: "mount-plaguelands",
          text: "Second spot: Eastern Plaguelands",
          detail:
            "Use it when the yetis are taken. Frenzied Plaguehounds and Monstrous Plaguebats (levels 56 to 58) roam the northern half of the zone, most of them around (50, 31). They give Rugged Leather on about 8 skins out of 10. So do the Defiling Hounds in Mount Hyjal, around (58, 35).",
        },
      ],
    },
    {
      key: "leatherworking",
      title: "Leatherworking 210 to 300",
      focus:
        "Work on this between dungeon runs. At 300 you can make the Wild Leather Armor Kit (+4 Defense and +10 Stamina on your legs), and Leatherworking has its own Warden's Leather gloves, belt and boots that rank just below the best pieces. The Professions page lists every craft and its materials.",
      goals: [
        {
          id: "lw-240",
          text: "Reach Leatherworking 240",
          detail: "Made with Thick Leather: Nightscape Pants, with a few Cured Rugged Hides from 225 to 230.",
          skill: { name: "Leatherworking", rank: 240 },
        },
        {
          id: "lw-270",
          text: "Reach Leatherworking 270",
          detail: "Rugged Leather from here on: Wicked Leather Gauntlets, with Heavy Scorpid Bracers from 255 to 260.",
          skill: { name: "Leatherworking", rank: 270 },
        },
        {
          id: "lw-300",
          text: "Reach Leatherworking 300",
          detail: "Heavy Scorpid Helms from 270 to 300.",
          skill: { name: "Leatherworking", rank: 300 },
        },
        {
          id: "lw-kits",
          text: "Put Rugged Armor Kits on your chest, hands, legs and feet",
          detail:
            "A Rugged Armor Kit costs 5 Rugged Leather and adds armor. You make it yourself from Leatherworking 225. Wowhead lists it as the defensive choice for all four slots. At Leatherworking 300, replace them with Wild Leather Armor Kits (22 Fel Leather and 3 Enchanted Leather each) when you can afford it: each gives +4 Defense and +10 Stamina.",
        },
      ],
    },
    {
      key: "quick",
      title: "Quests and vendors",
      focus:
        "These need no dungeon group, so do them while you wait for one. Together they fill your neck, cloak, a ring, a trinket and your idol with best-in-slot pieces.",
      goals: [
        {
          id: "quick-ring-of-protection",
          text: "Get the Ring of Protection",
          detail:
            "Reward of the quest Hidden Treasures, the end of the chain Pamela Redpath starts in Darrowshire, Eastern Plaguelands.",
          itemId: 15855,
        },
        {
          id: "quick-horn",
          text: "Get the Horn of Ve'han",
          detail:
            "A neck piece with hit chance and +5 Defense. Reward of the quest Work Well Done, from Tiala Whitemane in Mount Hyjal.",
          itemId: 275736,
        },
        {
          id: "quick-cloak",
          text: "Buy the Stalwart Cloak",
          detail:
            "The best defensive cloak. Pix Xizzix in Stranglethorn Vale sells it for 75 Tarnished Undermine Reals (a currency).",
          itemId: 272415,
        },
        {
          id: "quick-trinket",
          text: "Buy the Adaptive Combat Assistant",
          detail: "The best all-round trinket. Pix Xizzix sells it for 125 Tarnished Undermine Reals.",
          itemId: 272437,
        },
        {
          id: "quick-idol",
          text: "Buy the Enraged Idol",
          detail:
            "It gives 10 extra rage when you press Enrage, so equip it before a pull. Pix Xizzix sells it for 50 Tarnished Undermine Reals.",
          itemId: 272428,
        },
        {
          id: "quick-wristguards",
          text: "Turn Wildheart Bracers into Feralheart Wristguards",
          detail:
            "Buy Wildheart Bracers at the Auction House, then do the quest An Earnest Proposition from Mokvar in Orgrimmar. He asks for the bracers, Silithus Venom Samples and some gold. This is the first piece of the Feralheart set and it opens the rest of Mokvar's quest chain.",
          itemId: 226796,
        },
      ],
    },
    {
      key: "dungeons",
      title: "Dungeons, in this order",
      focus:
        "Run these as a tank until the listed piece drops. The order puts the biggest upgrades first. Pick up each dungeon's quests on the Dungeon quests page before you go.",
      goals: [
        {
          id: "dungeon-unyielding-maul",
          text: "Dire Maul North: Unyielding Maul",
          detail:
            "The best defensive weapon, with +11 Defense, more than any other piece here. It comes from the Gordok Tribute chest at the end of a tribute run, where you leave the guard bosses alive.",
          itemId: 18531,
        },
        {
          id: "dungeon-slaghide",
          text: "Lower Blackrock Spire: Slaghide Gauntlets",
          detail:
            "The best gloves. Urok Doomhowl drops them with random stats: of the Champion, Monkey, Bear, Beast, Bandit or Stamina are all good.",
          itemId: 13258,
        },
        {
          id: "dungeon-ouroboros",
          text: "Blackmaw Hold: Ouroboros Ring",
          detail: "Reward of the quest Blackmaw Reclamation, from Gatekeeper Rageroar in Azshara.",
          itemId: 260216,
        },
        {
          id: "dungeon-thralls-resolve",
          text: "Blackrock Depths: Thrall's Resolve",
          detail:
            "A ring for Horde players. Reward of the quest The Princess Saved?, which Princess Moira Bronzebeard gives after you beat the last boss.",
          itemId: 12544,
        },
        {
          id: "dungeon-belt",
          text: "Shaper's Terrace: Dinosaur Hide Belt",
          detail:
            "The best belt. Any enemy in the dungeon can drop it and it can be traded, so check the Auction House too.",
          itemId: 287040,
        },
        {
          id: "dungeon-idol",
          text: "Stratholme (undead side): Idol of Brutality",
          detail:
            "Dropped by Magistrate Barthilas. Swap to it after the pull, once the Enraged Idol has given its rage.",
          itemId: 23198,
        },
        {
          id: "dungeon-tuskblade",
          text: "Blackmaw Hold: Tuskblade Halberd",
          detail:
            "The best weapon for threat: your attacks get dodged and parried 2% less. Dropped by Bonesnout the Unbroken.",
          itemId: 280059,
        },
      ],
    },
    {
      key: "feralheart",
      title: "Feralheart set",
      focus:
        "Six Feralheart pieces are best in slot, and wearing six gives 40 attack power on top. Each one is an upgrade of a Wildheart piece (the druid dungeon set) through Mokvar's quest chain in Orgrimmar, so collect the Wildheart pieces while you run the dungeons above. The Feralheart set page lists every quest of that chain in order.",
      goals: [
        {
          id: "feralheart-boots",
          text: "Wildheart Boots, then Feralheart Treads",
          detail: "Wildheart Boots drop from Mother Smolderweb in Lower Blackrock Spire.",
          itemId: 226803,
        },
        {
          id: "feralheart-shoulders",
          text: "Wildheart Spaulders, then Feralheart Pauldrons",
          detail: "Wildheart Spaulders drop from Gizrul the Slavener in Lower Blackrock Spire.",
          itemId: 226798,
        },
        {
          id: "feralheart-legs",
          text: "Wildheart Kilt, then Feralheart Legguards",
          detail: "The Wildheart Kilt drops from Baron Rivendare, the last boss of Stratholme's undead side.",
          itemId: 226799,
        },
        {
          id: "feralheart-head",
          text: "Wildheart Cowl, then Feralheart Faceguard",
          detail: "The Wildheart Cowl drops from Darkmaster Gandling, the last boss of Scholomance.",
          itemId: 226801,
        },
        {
          id: "feralheart-chest",
          text: "Wildheart Vest, then Feralheart Armor",
          detail: "The Wildheart Vest drops from General Drakkisath, the last boss of Upper Blackrock Spire.",
          itemId: 226804,
        },
      ],
    },
    {
      key: "raid",
      title: "Raid ready",
      focus:
        "The last checks before your first raid. Stamina comes first, then Defense, then armor: a big health pool matters more than avoiding hits.",
      goals: [
        {
          id: "raid-hit",
          text: "Reach 8% hit chance",
          detail:
            "With 8% your attacks never miss a raid boss. The talent Nature's Reach gives 4%, so you need 4% from gear. The Stalwart Cloak and the Horn of Ve'han both have hit chance.",
        },
        {
          id: "raid-defense",
          text: "Reach 359 Defense",
          detail:
            "That is what Wowhead's best-in-slot set gives with the neck and wrist enchants below. Your Defense is on the character sheet and starts at 300. At 440 a raid boss can no longer land a critical hit on you. No gear before raids gets there: the most you can reach is 401. The Defense table on this page lists every point and what each one costs you.",
        },
        {
          id: "raid-enchants",
          text: "Enchant your neck, wrists and cloak",
          detail:
            "Neck: Enchant Necklace - Deflection (+5 Defense; 8 Greater Nether Essence, 2 Large Radiant Shards, 2 Dream Dust, 4 Cerulean Dye, 4 Magenta Dye). Wrists: Enchant Bracer - Superior Deflection (+9 Defense; 3 Large Brilliant Shards). Cloak: Enchant Cloak - Superior Defense (+70 armor; 8 Illusion Dust). Buy the materials and ask an enchanter in trade chat.",
        },
        {
          id: "raid-head-shoulders",
          text: "Enchant your head and shoulders",
          detail: "Head: Lesser Arcanum of Voracity. Shoulders: Chromatic Mantle of the Dawn.",
        },
        {
          id: "raid-enchant-rest",
          text: "Enchant your weapon, chest, hands and feet",
          detail:
            "Weapon: Enchant 2H Weapon - Agility (+25 Agility; 10 Large Brilliant Shards, 6 Greater Eternal Essence, 14 Illusion Dust, 4 Essence of Air). Chest, hands, legs and feet: an armor kit you make yourself, the Wild Leather Armor Kit for Defense or the Rugged Armor Kit for armor. A piece holds one or the other, not both.",
        },
        {
          id: "raid-attune-molten-core",
          text: "Molten Core: do Attunement to the Core",
          detail:
            "Lothos Riftwaker gives this quest. He stands inside Blackrock Mountain. Go to the Molten Core entry portal in Blackrock Depths, pick up a Core Fragment there and bring it back to him.",
          questId: 7848,
        },
        {
          id: "raid-attune-onyxia",
          text: "Onyxia's Lair: earn the Drakefire Amulet",
          detail:
            "A long chain, so start it now. Warlord Goretooth in Kargath, Badlands, at (5.8, 47.5), gives Warlord's Command: kill Highlord Omokk, War Master Voone and Overlord Wyrmthalak in Lower Blackrock Spire and loot the Important Blackrock Documents. Then, in order: Eitrigg's Wisdom (Eitrigg, in Thrall's chamber in Orgrimmar), For The Horde! (the head of Warchief Rend Blackhand, Upper Blackrock Spire), What the Wind Carries (Thrall), The Champion of the Horde (find Rexxar, who walks the roads of Desolace), The Testament of Rexxar (Myranda the Hag in the Western Plaguelands, at (50.8, 77.8)), Oculus Illusions (20 Black Dragonspawn Eyes from Blackrock Spire), Emberstrife (his den in the Wyrmbog, Dustwallow Marsh), the Test of Skulls quests (kill the drakes Scryer in Winterspring, Somnus, Chronalis at the Caverns of Time in Tanaris, and Axtroz at Grim Batol), Ascension... (back to Rexxar) and Blood of the Black Dragon Champion (kill General Drakkisath in Upper Blackrock Spire). Rexxar then gives you the Drakefire Amulet. Keep it in your bags.",
          questId: 6602,
        },
        {
          id: "raid-consumables",
          text: "Stock raid consumables",
          detail:
            "Flask of the Titans for health, Elixir of the Mongoose for Agility, Elixir of the Phalanx for armor and health, Juju Power for Strength, and a Dense Weightstone on your mace.",
        },
      ],
    },
  ],
  sources: [
    {
      title: "Wowhead: Feral Druid tank best in slot gear",
      url: "https://www.wowhead.com/forever/guide/classes/druid/feral/bis-gear-tank",
    },
    {
      title: "Wowhead: Feral Druid tank stat priority",
      url: "https://www.wowhead.com/forever/guide/classes/druid/feral/stat-priority-pve-tank",
    },
    {
      title: "Wowhead: Feral Druid tank enchants and consumables",
      url: "https://www.wowhead.com/forever/guide/classes/druid/feral/enchants-consumables-pve-tank",
    },
    {
      title: "Wowhead Forever: Rugged Leather",
      url: "https://www.wowhead.com/forever/item=8170/rugged-leather",
    },
  ],
};
