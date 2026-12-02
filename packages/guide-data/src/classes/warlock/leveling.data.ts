// Forever Codex guide data. The website and the addon are both built from this package.
// Checkpoints follow the verified talent order (talents.data.ts), trainer levels (trainer.data.ts) and the demon
// quests (quests.data.ts). Zones are only named where the quest text names them. Crafted items are the Tailoring
// pieces from gear.data.ts, placed in the band of their required level.
import type { Ability, Checkpoint, Milestone } from "../../leveling/leveling.types.ts";

export const checkpoints: readonly Checkpoint[] = [
  {
    levels: { min: 10, max: 12 },
    title: "Voidwalker and your first spells",
    where:
      "Durotar and Orgrimmar. The Voidwalker quests start with Ophek in Durotar (54.2, 41.2). He sends you to Gan'rul Bloodeye in Orgrimmar (48.2, 45.4), who has you summon the demon.",
    talents: "Improved Corruption, ranks 1 to 3 (levels 10 to 12)",
    train:
      "At 10: Drain Soul (3 silver), Create Healthstone (3 silver), Demon Skin rank 2 (3 silver), Immolate rank 2 (3 silver). At 12: Curse of Weakness rank 2 (6 silver), Shadow Bolt rank 3 (6 silver), Health Funnel (6 silver).",
    items: [{ name: "Shadow Boots", itemId: 253895, source: "Crafted with Tailoring", confidence: "confirmed" }],
    tips: [
      "Sell your starting gear and food at login. The guide says that pays for rank 1 Immolate at level 1, which costs 10 copper.",
      "Keep your demon alive between pulls. The guide says a bandage or a resummon is usually better than Health Funnel.",
      "Bind your DoTs and Fear to focus targeting, so you can cast them on a mob without changing target.",
    ],
    doneWhen: "You have the Voidwalker from quest 1504, and you have trained Drain Soul and Demon Skin.",
  },
  {
    levels: { min: 13, max: 19 },
    title: "Corruption, Drain Life and Searing Pain",
    where:
      "No zone route for an Orc Warlock is written yet. Quest where you like, and use the wand as your filler until level 30.",
    talents:
      "Improved Corruption, ranks 4 and 5 (13 and 14); Suppression, ranks 1 to 3 (15 to 17); Unholy Power, ranks 1 and 2 (18 and 19)",
    train:
      "At 14: Corruption rank 2 (9 silver), Drain Life (9 silver), Curse of Recklessness (9 silver). At 16: Life Tap rank 2 (12 silver), Unending Breath (12 silver). At 18: Bane of Agony rank 2 (15 silver), Searing Pain (15 silver), Create Soulstone (15 silver).",
    items: [
      { name: "Filigreed Shadow Gown", itemId: 253907, source: "Crafted with Tailoring", confidence: "confirmed" },
      { name: "Shadow Gloves", itemId: 253919, source: "Crafted with Tailoring", confidence: "confirmed" },
      { name: "Shadow Sash", itemId: 253931, source: "Crafted with Tailoring", confidence: "confirmed" },
    ],
    tips: [
      "Get a wand: the guide suggests a Lesser Magic Wand (level 5) or a Greater Magic Wand (level 13), from the Auction House or an Enchanter.",
      "Life Tap whenever you have health to spare. Don't sit at full health with mana missing.",
      "Fear lasts up to 10 seconds, and its range is 20 yards.",
    ],
    doneWhen: "You have trained Drain Life and Corruption rank 2, and you have a wand.",
  },
  {
    levels: { min: 20, max: 29 },
    title: "Succubus and Curse of the Elements",
    where:
      "The Succubus quests run from Orgrimmar to the Cleft of Shadow, the Crossroads, Malaka'jin, Camp Taurajo and the Barrens, and back to Gan'rul Bloodeye in Orgrimmar.",
    talents:
      "Unholy Power, ranks 3 to 5 (20 to 22); Demonic Energies, ranks 1 and 2 (23 and 24); Improved Drains, ranks 1 to 3 (25 to 27); Amplify Curse (28); Improved Bane of Agony, rank 1 (29)",
    train:
      "At 20: Shadow Bolt rank 4 (20 silver), Immolate rank 3 (20 silver), Health Funnel rank 2 (20 silver), Curse of the Elements rank 1 (26 silver, 31 copper), Rain of Fire (20 silver), Ritual of Summoning (20 silver), Demon Armor rank 1 (20 silver). At 22: Eye of Kilrogg, Create Healthstone rank 2, Curse of Weakness rank 3, Drain Life rank 2. At 24: Drain Mana, Sense Demons, Corruption rank 3, Drain Soul rank 2 (30 silver).",
    items: [
      { name: "Shadow Circlet", itemId: 253955, source: "Crafted with Tailoring", confidence: "confirmed" },
      { name: "Filigreed Shadow Leggings", itemId: 253943, source: "Crafted with Tailoring", confidence: "confirmed" },
      { name: "Shadow Gown", itemId: 253967, source: "Crafted with Tailoring", confidence: "confirmed" },
      { name: "Filigreed Shadow Circlet", itemId: 253981, source: "Crafted with Tailoring", confidence: "confirmed" },
      { name: "Shadow Leggings", itemId: 253993, source: "Crafted with Tailoring", confidence: "confirmed" },
    ],
    tips: [
      "Skip Soothing Kiss and Lesser Invisibility while leveling, as the guide says.",
      "Keep your demon alive: a fresh Succubus costs a Soul Shard.",
      "Use rank 1 Drain Soul to finish mobs. A kill under it gives you a Soul Shard.",
    ],
    doneWhen: "The Succubus quests are done, and you have Curse of the Elements rank 1.",
  },
  {
    levels: { min: 30, max: 37 },
    title: "Felhunter and Drain Life as your filler",
    where:
      "Felhunter quests: Strahad Farsan in Ratchet (quests 2996, 1805 and 1795), and Jorah Annison in the Undercity (quests 1801 and 1803).",
    talents:
      "Improved Bane of Agony, rank 2 (30); Suppression, ranks 4 and 5 (31 and 32); Pandemic, ranks 1 to 3 (33 to 35); Improved Life Tap, rank 1 (36); Siphon Life (37)",
    train:
      "At 30: Demon Armor rank 2 (60 silver), Subjugate Demon (60 silver), Curse of the Elements rank 2, Hellfire (60 silver), Create Soulstone rank 2, Immolate rank 4, Drain Life rank 3 (60 silver). At 32: Conflagrate rank 2, Shadowburn rank 3, Fear rank 2, Shadow Ward, Curse of Weakness rank 4. At 34: Searing Pain rank 3, Create Healthstone rank 3, Rain of Fire rank 2, Drain Mana rank 2, Corruption rank 4. At 36: Life Tap rank 4, Create Firestone rank 2, Create Spellstone, Health Funnel rank 4, Shadow Bolt rank 6.",
    items: [
      { name: "Black Slippers", itemId: 254007, source: "Crafted with Tailoring", confidence: "confirmed" },
      { name: "Black Handwraps", itemId: 254027, source: "Crafted with Tailoring", confidence: "confirmed" },
    ],
    tips: [
      "From level 30, Drain Life (rank 3 or higher) is your filler. Use it on most pulls.",
      "The Felhunter chain goes Ratchet, then the Undercity for Jorah Annison, then back to Ratchet.",
      "The guide lists Subjugate Demon grimoires to buy at levels 30, 44 and 58 for your demon.",
    ],
    doneWhen: "You have the Felhunter from quest 1795, and Drain Life rank 3 is trained.",
  },
  {
    levels: { min: 38, max: 46 },
    title: "Soul Siphon and Shadow Mastery",
    where: "No zone route for an Orc Warlock is written yet. Quest where you like.",
    talents:
      "Siphon Life rank 1 (already taken at 37); Soul Siphon, ranks 1 to 3 (38 to 40); Improved Life Tap, rank 2 (41); Shadow Mastery, ranks 1 to 5 (42 to 46)",
    train:
      "At 38: Bane of Agony rank 4, Siphon Life rank 2, Detect Invisibility rank 2, Drain Life rank 4, Drain Soul rank 3. At 40: Immolate rank 5, Demon Armor rank 3, Curse of the Elements rank 3 (1 gold, 47 silver, 36 copper), Conflagrate rank 3, Shadowburn rank 4, Create Soulstone rank 3, Howl of Terror. At 42: Hellfire rank 2, Curse of Weakness rank 5, Shadow Ward rank 2, Searing Pain rank 4, Death Coil, Curse of Recklessness rank 3. At 44: Shadow Bolt rank 7, Corruption rank 5, Health Funnel rank 5, Drain Mana rank 3, Subjugate Demon rank 2. At 46: Life Tap rank 5 (130 silver), Drain Life rank 5 (130 silver), Rain of Fire rank 3, Create Healthstone rank 4, Create Firestone rank 3.",
    items: [
      { name: "Black Cord", itemId: 254043, source: "Crafted with Tailoring", confidence: "confirmed" },
      { name: "Netherpearl Shoulders", itemId: 254055, source: "Crafted with Tailoring", confidence: "confirmed" },
      { name: "Netherpearl Cuffs", itemId: 254067, source: "Crafted with Tailoring", confidence: "confirmed" },
    ],
    tips: [
      "Howl of Terror (level 40) and Death Coil (level 42) are your emergency buttons. Keep them on your bars.",
      "Curse of the Elements rank 3 is the one the guide casts first from level 40.",
      "Don't clip DoTs and don't put the whole set on a mob that is about to die.",
      "Level 40: the Felsteed quest (4490) from Strahad Farsan in Ratchet (62.5, 35.5) teaches the Felsteed summon, your mount.",
    ],
    doneWhen: "Soul Siphon is at rank 3, Shadow Mastery is at rank 5, and you have Death Coil.",
  },
  {
    levels: { min: 47, max: 52 },
    title: "Wrack",
    where: "No zone route for an Orc Warlock is written yet. Quest where you like.",
    talents: "Wrack (47); Malevolence, ranks 1 to 5 (48 to 52)",
    train:
      "At 48: Bane of Agony rank 5, Create Spellstone rank 2, Banish, Shadowburn rank 5, Siphon Life rank 3, Conflagrate rank 4, Soul Fire. At 50: Immolate rank 6, Curse of Tongues, Demon Armor rank 4, Detect Invisibility rank 3, Incinerate rank 2, Curse of the Elements rank 4, Searing Pain rank 5, Death Coil rank 2, Create Soulstone rank 4. At 52: Shadow Bolt rank 8, Drain Soul rank 4, Health Funnel rank 6, Curse of Weakness rank 6, Shadow Ward rank 3.",
    items: [
      { name: "Black Waistcord", itemId: 254087, source: "Crafted with Tailoring", confidence: "confirmed" },
      { name: "Black Gloves", itemId: 254101, source: "Crafted with Tailoring", confidence: "confirmed" },
      { name: "Black Sandals", itemId: 254113, source: "Crafted with Tailoring", confidence: "confirmed" },
    ],
    tips: [
      "Wrack needs Siphon Life and 30 points in Affliction. The guide takes it at 47, the first level where that is possible without giving up Demonology points.",
      "Malevolence is a core talent in the guide: five points, from 48 to 52.",
      "Wrack is a channel. Stop it when something higher on the level 60 list is due.",
      "Level 50: the Infernal quests start with Niby the Almighty in Felwood (41.5, 44.8).",
    ],
    doneWhen: "You have Wrack and Siphon Life, and Malevolence is at rank 5.",
  },
  {
    levels: { min: 53, max: 60 },
    title: "Fel Concentration, Nightfall and level 60",
    where:
      "Level 60 rotation: see the Rotation page. The guide's level 60 build is the Wrack build. The Level 60 plan lists the Dreadsteed quests, Tailoring and Enchanting to 300, the vendor pieces and the dungeons, in order.",
    talents:
      "Fel Concentration, ranks 1 to 3 (53 to 55); Nightfall, ranks 1 and 2 (56 and 57); Improved Shadow Bolt, ranks 1 to 3 (58 to 60)",
    train:
      "At 54: Corruption rank 6, Hellfire rank 3, Drain Life rank 6, Drain Mana rank 4, Howl of Terror rank 2, Conflagrate rank 5. At 56: Life Tap rank 6, Curse of Recklessness rank 4, Soul Fire rank 2, Create Firestone rank 4, Shadowburn rank 6, Fear rank 3. At 58: Rain of Fire rank 4, Bane of Agony rank 6, Subjugate Demon rank 3, Create Healthstone rank 5, Searing Pain rank 6, Death Coil rank 3, Siphon Life rank 4. At 60: Shadow Bolt rank 9, Immolate rank 7, Health Funnel rank 7, Demon Armor rank 5, Incinerate rank 3, Create Spellstone rank 3, Conflagrate rank 6, Create Soulstone rank 5, Bane of Doom (not used).",
    items: [],
    tips: [
      "Bane of Agony on every fight. Never Bane of Doom, the guide says.",
      "Amplify Curse goes on Bane of Agony, and the guide says to keep Corruption and Siphon Life refreshed.",
      "Keep your health and mana up with Life Tap right after a full Wrack, when mana is below about 40%.",
      "Level 60: the Dreadsteed quests start with Gorzeeki Wildeyes in the Burning Steppes (12.5, 31.5). Start them on the Level 60 plan.",
    ],
    doneWhen: "You are level 60 with all 51 talent points spent in the order on the Talents page.",
  },
];

export const abilities: readonly Ability[] = [
  {
    level: 1,
    name: "Immolate",
    text: "Sets the target on fire: a hit at once, then fire damage over 15 seconds.",
    kind: "damage",
  },
  {
    level: 4,
    name: "Corruption",
    text: "Shadow damage over 12 seconds on the target. It takes 2 seconds to cast.",
    kind: "damage",
  },
  {
    level: 6,
    name: "Shadow Bolt",
    text: "Your basic attack spell: a shadow bolt that takes 2.2 seconds to cast.",
    kind: "damage",
  },
  {
    level: 6,
    name: "Life Tap",
    text: "Turns some of your health into mana straight away. Spirit increases how much you get.",
    kind: "util",
  },
  {
    level: 8,
    name: "Bane of Agony",
    text: "Shadow damage over 24 seconds, which starts slow and speeds up.",
    kind: "damage",
  },
  {
    level: 8,
    name: "Fear",
    text: "Makes the target run in fear for up to 10 seconds. Damage can break the fear.",
    kind: "util",
  },
  {
    level: 10,
    name: "Drain Soul",
    text: "A 15-second channel of shadow damage. Rank 1 is the one the guide uses to finish mobs for a Soul Shard.",
    kind: "damage",
  },
  {
    level: 12,
    name: "Health Funnel",
    text: "Channels for 10 seconds and gives your demon health every second.",
    kind: "demon",
  },
  {
    level: 14,
    name: "Drain Life",
    text: "Channels for 5 seconds and moves 10 health per second from the target to you.",
    kind: "damage",
  },
  { level: 14, name: "Curse of Recklessness", text: "Cuts the target's armor by 175 for 2 minutes.", kind: "curse" },
  {
    level: 18,
    name: "Searing Pain",
    text: "A fire spell with a 1.5-second cast. It makes a lot of threat.",
    kind: "damage",
  },
  {
    level: 20,
    name: "Curse of the Elements",
    text: "Lowers the target's magic resistance by 30 and makes it take 4% more magic damage for 5 minutes.",
    kind: "curse",
  },
  {
    level: 20,
    name: "Demon Armor",
    text: "A stronger self buff than Demon Skin: more armor, Shadow resistance and health regeneration.",
    kind: "demon",
  },
  {
    level: 30,
    name: "Hellfire",
    text: "Burns everything around you for 15 seconds, including you. Use it on packs.",
    kind: "damage",
  },
  {
    level: 30,
    name: "Subjugate Demon",
    text: "Takes control of a demon up to level 45 so that it fights for you. Uses a Soul Shard.",
    kind: "demon",
  },
  {
    level: 37,
    name: "Siphon Life",
    text: "Steals health from the target every 3 seconds for 30 seconds. Higher ranks steal more.",
    kind: "damage",
  },
  {
    level: 40,
    name: "Howl of Terror",
    text: "Makes up to 5 enemies within 10 yards flee in terror for 10 seconds. 40-second cooldown.",
    kind: "util",
  },
  {
    level: 42,
    name: "Death Coil",
    text: "Makes the enemy run in horror for 3 seconds and deals shadow damage. Two-minute cooldown.",
    kind: "util",
  },
  {
    level: 47,
    name: "Wrack",
    text: "A channeled Shadow spell. Its ticks are faster while you channel it, and it is the core of the level 60 rotation.",
    kind: "damage",
  },
];

export const milestones: readonly Milestone[] = [
  {
    level: 10,
    title: "Voidwalker quests",
    icon: "spell_shadow_haunting",
    text: "Start the Voidwalker quests with Ophek in Durotar (54.2, 41.2). They end with your first demon.",
  },
  {
    level: 20,
    title: "Succubus quests",
    icon: "spell_shadow_ragingscream",
    text: "The Succubus chain starts with Gan'rul Bloodeye and runs to the Barrens and back. From level 20 your demon is the Sayaad.",
  },
  {
    level: 30,
    title: "Felhunter quests",
    icon: "spell_shadow_enslavedemon",
    text: "The Felhunter chain starts with Strahad Farsan in Ratchet, goes to the Undercity for Jorah Annison, and ends back in Ratchet. From 30, Drain Life is your filler.",
  },
  {
    level: 37,
    title: "Siphon Life",
    icon: "spell_shadow_requiem",
    text: "Siphon Life is the first talent that heals you from a damage over time spell. Wrack comes at 47.",
  },
  {
    level: 47,
    title: "Wrack",
    icon: "ability_deathknight_hemorrhagicfever",
    text: "Wrack is the core of the level 60 rotation. Take it at 47 with the rest of the build.",
  },
  {
    level: 40,
    title: "Felsteed",
    icon: "ability_mount_whitedirewolf",
    text: "Learn the Felsteed summon from Strahad Farsan in Ratchet (62.5, 35.5) with quest 4490. It is your mount from level 40.",
  },
  {
    level: 50,
    title: "Infernal quests",
    icon: "spell_shadow_summoninfernal",
    text: "The Infernal quests start with Niby the Almighty in Felwood (41.5, 44.8). They end with Kroshius' Infernal Core.",
  },
  {
    level: 60,
    title: "Dreadsteed quests",
    icon: "ability_mount_whitedirewolf",
    text: "The Dreadsteed quests start with Gorzeeki Wildeyes in the Burning Steppes (12.5, 31.5). The Level 60 plan lists every step.",
  },
  {
    level: 60,
    title: "Level 60 rotation",
    icon: "spell_shadow_auraofdarkness",
    text: "Open the Rotation page for the level 60 Wrack build, with Bane of Agony on every fight.",
  },
];
