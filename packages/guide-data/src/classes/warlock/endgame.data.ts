// Forever Codex guide data. The website and the addon are both built from this package.
// Sources: Wowhead Forever's Affliction Warlock BiS guide (Zephan, 2026/12/01), its enchants and consumables guide
// (2026/12/01) and its stat priority guide, quest and item tooltips (nether), read 2026-12-02. Goal ids are saved
// ticks: never rename one.
import type { EndgamePlan } from "../../endgame/endgame.types.ts";

export const endgamePlan: EndgamePlan = {
  phases: [
    {
      key: "mount",
      title: "Epic mount: Felsteed, then Dreadsteed",
      focus:
        "A Warlock has no riding skill. The Felsteed is the summon you learn at 40. The Dreadsteed is the level 60 epic mount, from a quest chain that starts with Gorzeeki Wildeyes in the Burning Steppes. Do the chain before you need the mount.",
      goals: [
        {
          id: "wl-mount-felsteed",
          text: "Learn Summon Felsteed from Strahad Farsan in Ratchet",
          detail: "Level 40. Strahad Farsan (62.5, 35.5) teaches the summon in Ratchet.",
          questId: 4490,
        },
        {
          id: "wl-mount-banehollow",
          text: "Buy Shadowy Potions from Gorzeeki Wildeyes, then speak with Lord Banehollow",
          detail:
            "Gorzeeki Wildeyes is in the Burning Steppes (12.5, 31.5). Use the potions to travel through Jaedenar, and speak with Lord Banehollow in Felwood.",
          questId: 7623,
        },
        {
          id: "wl-mount-ulathek",
          text: "Ulathek the Traitor: bring The Traitor's Heart to Lord Banehollow",
          detail: "Confront Ulathek, then bring The Traitor's Heart to Lord Banehollow in Jaedenar.",
          questId: 7624,
        },
        {
          id: "wl-mount-xorothian-stardust",
          text: "Xorothian Stardust: buy it from Ur'dan and bring it to Gorzeeki Wildeyes",
          detail: "Purchase Xorothian Stardust from Ur'dan, then bring it to Gorzeeki Wildeyes in the Burning Steppes.",
          questId: 7625,
        },
        {
          id: "wl-mount-arcanite",
          text: "Arcanite: bring 3 Arcanite Bars to Gorzeeki Wildeyes",
          detail: "Bring 3 Arcanite Bars to Gorzeeki Wildeyes in the Burning Steppes.",
          questId: 7630,
        },
        {
          id: "wl-mount-imp-delivery",
          text: "Imp Delivery: take the Imp in a Jar to the Scholomance alchemy lab",
          detail:
            "Level 60. Bring the Imp in a Jar to the alchemy lab in the Scholomance. After the parchment is created, return the jar to Gorzeeki Wildeyes.",
          questId: 7629,
        },
        {
          id: "wl-mount-dreadsteed",
          text: "Dreadsteed of Xoroth: read Mor'zul's Instructions, then summon and bind the Dreadsteed",
          detail:
            "Level 60. Mor'zul Bloodbringer gives the quest. Summon a Xorothian Dreadsteed, defeat it, then bind its spirit to you.",
          questId: 7631,
        },
      ],
    },
    {
      key: "professions",
      title: "Tailoring and Enchanting to 300",
      focus:
        "Tailoring makes the cloth pieces in the pre-raid list: Felcloth Shoulders, Felcloth Gloves, Robe of Winter Night, Mantle of the Timbermaw and Belt of the Archmage. Enchanting gives the enchants on the Gear page.",
      goals: [
        {
          id: "wl-tailoring-300",
          text: "Reach Tailoring 300",
          detail:
            "Felcloth Shoulders (Tailoring 265), Felcloth Gloves (280), Robe of Winter Night (pattern from 245), Mantle of the Timbermaw (290; its pattern needs Timbermaw Hold at Revered) and Belt of the Archmage (295).",
          skill: { name: "Tailoring", rank: 300 },
        },
        {
          id: "wl-enchanting-300",
          text: "Reach Enchanting 300",
          detail:
            "The 300 enchants are Enchant Bracer - Greater Spellpower, Enchant Off-Hand - Superior Intellect, and Enchant 2H Weapon - Spellblasting or Mighty Spell Power.",
          skill: { name: "Enchanting", rank: 300 },
        },
      ],
    },
    {
      key: "quick",
      title: "Vendors and quests",
      focus:
        "These need no dungeon group. Pix Xizzix in Stranglethorn Vale sells three of the best vendor pieces for Tarnished Undermine Reals.",
      goals: [
        {
          id: "wl-quick-arcanoweave-cloak",
          text: "Buy the Arcanoweave Cloak from Pix Xizzix",
          detail: "Costs 75 Tarnished Undermine Reals. Back piece with +8 Intellect and +1% Hit.",
          itemId: 272411,
        },
        {
          id: "wl-quick-magicians-cord",
          text: "Buy the Magician's Cord from Pix Xizzix",
          detail: "Costs 100 Tarnished Undermine Reals. Waist piece with +24 Intellect and +12 Stamina.",
          itemId: 272393,
        },
        {
          id: "wl-quick-weakness-analyzer",
          text: "Buy the Weakness Analyzer from Pix Xizzix",
          detail:
            "Costs 125 Tarnished Undermine Reals. Trinket with up to 18 magical damage and healing, and a use for +5% crit (6 minute cooldown).",
          itemId: 272438,
        },
        {
          id: "wl-quick-royal-seal",
          text: "Get the Royal Seal of Eldre'Thalas from the quest Harnessing Shadows",
          detail:
            "Warlock trinket: up to 18 spell damage and healing, and 18 more against Demons. Pair it with the Weakness Analyzer.",
          itemId: 18467,
        },
        {
          id: "wl-quick-eye-of-orgrimmar",
          text: "Get the Eye of Orgrimmar from the quest The Princess Saved?",
          detail: "Horde ring with +7 Intellect and up to 18 magical damage and healing.",
          itemId: 12545,
        },
      ],
    },
    {
      key: "dungeons",
      title: "Dungeons, in this order",
      focus:
        "Run these as a DPS player with a tank and a healer. The order goes by dungeon and places the biggest Affliction upgrades first.",
      goals: [
        {
          id: "wl-dungeon-dire-maul-bauble",
          text: "Dire Maul: Obsidian Bauble from Pusillin",
          detail: "The off-hand. Pair it with a one-hander such as Blade of the New Moon.",
          itemId: 18316,
        },
        {
          id: "wl-dungeon-dire-maul-wristguards",
          text: "Dire Maul: Sublime Wristguards from Guard Mol'dar or Guard Slip'kik",
          detail: "The Realistic wrists.",
          itemId: 18497,
        },
        {
          id: "wl-dungeon-dire-maul-rod",
          text: "Dire Maul: Rod of the Ogre Magi from Mizzle the Crafty",
          detail: "The two-hand pick. It needs a two-hand spell enchant to beat a one-hander.",
          itemId: 18534,
        },
        {
          id: "wl-dungeon-immolthar",
          text: "Dire Maul: Blade of the New Moon from Immol'thar",
          detail: "A one-hander dagger with up to 88 Shadow damage. Take it when you have no two-hand spell enchant.",
          itemId: 18372,
        },
        {
          id: "wl-dungeon-turban",
          text: "Blackrock Spire: Spellweaver's Turban from General Drakkisath",
          detail: "The Realistic head piece, with up to 33 magical damage and healing and +1% Hit.",
          itemId: 22267,
        },
        {
          id: "wl-dungeon-valthalak-leggings",
          text: "Blackrock Spire: Leggings of Torment from Lord Valthalak",
          detail: "The Realistic legs piece, with up to 34 Shadow damage.",
          itemId: 22342,
        },
        {
          id: "wl-dungeon-rune-band",
          text: "Blackrock Spire: Rune Band of Wizardry from Lord Valthalak",
          detail: "The Realistic ring, with +1% Hit and up to 13 magical damage and healing.",
          itemId: 22339,
        },
        {
          id: "wl-dungeon-scholomance",
          text: "Scholomance: Dark Advisor's Pendant from Vectus",
          detail: "The neck piece, with up to 20 Shadow damage, +9 Stamina and +8 Intellect.",
          itemId: 18691,
        },
        {
          id: "wl-dungeon-stratholme",
          text: "Stratholme: Skul's Ghastly Touch from Skul",
          detail: "The wand, with up to 14 Shadow damage on equip.",
          itemId: 13396,
        },
        {
          id: "wl-dungeon-blackrock-depths",
          text: "Blackrock Depths: Omnicast Boots from Golem Lord Argelmach",
          detail: "Boots with up to 20 magical damage and healing and +12 Intellect.",
          itemId: 11822,
        },
      ],
    },
    {
      key: "raid",
      title: "Raid ready",
      focus:
        "The last checks before your first raid. Affliction is limited by Hit: once Hit reaches the cap, Crit and Spell Power come first.",
      goals: [
        {
          id: "wl-raid-hit",
          text: "Reach 12% Hit from gear and buffs",
          detail:
            "Suppression gives 1% per point, 5% at 5/5, so 12% from gear and buffs reaches the cap. Past the cap, Hit does nothing, so swap it for Spell Power or Crit.",
        },
        {
          id: "wl-raid-enchant-head-legs",
          text: "Enchant your head and legs with Arcanum of Focus",
          detail: "+8 Spell Power each. A Libram of Focus from Dire Maul turns into the Arcanum.",
        },
        {
          id: "wl-raid-enchant-neck-bracers",
          text: "Enchant your neck and bracers",
          detail:
            "Neck: Enchant Necklace - Spell Power (Enchanting 210, +6 Spell Power). Bracers: Enchant Bracer - Greater Spellpower (Enchanting 300, +16 Spell Power).",
        },
        {
          id: "wl-raid-enchant-cloak",
          text: "Enchant your cloak",
          detail:
            "Enchant Cloak - Greater Resistance (Enchanting 265, +5 to every resistance) is the best option. Enchant Cloak - Greater Defense (Enchanting 205, +60 armor) is the cheaper one.",
        },
        {
          id: "wl-raid-enchant-chest-hands-feet",
          text: "Put a Mystic Rugged Armor Kit on your chest, hands and feet",
          detail:
            "Leatherworking makes the kit for anyone to apply: +6 Spell Power and +40 armor on each piece. On the chest it beats Enchant Chest - Major Intellect (Enchanting 290, +10 Intellect) for damage.",
        },
        {
          id: "wl-raid-enchant-weapon",
          text: "Enchant your weapon",
          detail:
            "Two-hand: Enchant 2H Weapon - Spellblasting (Enchanting 300, +65 Spell Power) or Enchant 2H Weapon - Mighty Spell Power (Enchanting 300, +55 Spell Power). One-hander: Enchant Weapon - Revelation (Enchanting 140) and Enchant Off-Hand - Superior Intellect (Enchanting 300) on the off-hand.",
        },
        {
          id: "wl-attune-molten-core",
          text: "Molten Core: do Attunement to the Core",
          detail:
            "Lothos Riftwaker gives this quest. He stands inside Blackrock Mountain. Go to the Molten Core entry portal in Blackrock Depths, pick up a Core Fragment there and bring it back to him.",
          questId: 7848,
        },
        {
          id: "wl-attune-onyxia",
          text: "Onyxia's Lair: earn the Drakefire Amulet",
          detail:
            "A long chain, so start it now. Warlord Goretooth in Kargath, Badlands, at (5.8, 47.5), gives Warlord's Command: kill Highlord Omokk, War Master Voone and Overlord Wyrmthalak in Lower Blackrock Spire and loot the Important Blackrock Documents. Then, in order: Eitrigg's Wisdom (Eitrigg, in Thrall's chamber in Orgrimmar), For The Horde! (the head of Warchief Rend Blackhand, Upper Blackrock Spire), What the Wind Carries (Thrall), The Champion of the Horde (find Rexxar, who walks the roads of Desolace), The Testament of Rexxar (Myranda the Hag in the Western Plaguelands, at (50.8, 77.8)), Oculus Illusions (20 Black Dragonspawn Eyes from Blackrock Spire), Emberstrife (his den in the Wyrmbog, Dustwallow Marsh), the Test of Skulls quests (kill the drakes Scryer in Winterspring, Somnus, Chronalis at the Caverns of Time in Tanaris, and Axtroz at Grim Batol), Ascension... (back to Rexxar) and Blood of the Black Dragon Champion (kill General Drakkisath in Upper Blackrock Spire). Rexxar then gives you the Drakefire Amulet. Keep it in your bags.",
          questId: 6602,
        },
        {
          id: "wl-raid-consumables",
          text: "Stock raid consumables",
          detail:
            "The consumables on the Gear page: Flask of Supreme Power, Greater Arcane Elixir, Elixir of Shadow Power, Elixir of the Owl, Baked Salmon or Lobster Stew, Wizard Oil, Major Spellstone and Major Spellblasting Potion, plus a mana item.",
        },
      ],
    },
  ],
  sources: [
    {
      title: "Wowhead: Affliction Warlock Best in Slot (BiS) Gear",
      url: "https://www.wowhead.com/forever/guide/classes/warlock/affliction/bis-gear",
    },
    {
      title: "Wowhead: Best Enchants & Consumables for Affliction Warlocks",
      url: "https://www.wowhead.com/forever/guide/classes/warlock/affliction/enchants-consumables-pve-dps",
    },
    {
      title: "Wowhead: Affliction Warlock Attribute and Stat Guide",
      url: "https://www.wowhead.com/forever/guide/classes/warlock/affliction/stat-priority-pve-dps",
    },
  ],
};
