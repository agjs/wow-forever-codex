// Forever Codex guide data. The website and the addon are both built from this package.
import type { CraftingProfession } from "../../professions/professions.types.ts";

export const leatherworking: CraftingProfession = {
  key: "leatherworking",
  name: "Leatherworking",
  icon: "trade_leatherworking",
  changes: [
    "Every recipe, reagent and skill color on this page comes from Wowhead's Forever database. From 210 to 300 the route and craft counts follow Wowhead's Tried & Tested leveling guide (checked Nov 22). Counts are averages: orange always gives a point, yellow usually does, green rarely.",
    "Forever added many new recipes (the Skulker's, Warden's, Mender's and similar sets, and the Gustwoven hoods). Most of them need Cured Heavy Hide, Pristine Hide or gems, so they cost more than the route above.",
    "Forever also added Forceful and Mystic versions of the Thick and Rugged Armor Kits, made from a normal kit plus extra materials.",
  ],
  ranks: [
    {
      skill: 1,
      cap: 75,
      name: "Apprentice Leatherworking",
      where: "Karolek in Orgrimmar, Tarn in Thunder Bluff or Arthur Moore in Undercity.",
      requirement: "No requirement.",
      origin: "forever",
    },
    {
      skill: 50,
      cap: 150,
      name: "Journeyman Leatherworking",
      where: "Karolek in Orgrimmar, Tarn in Thunder Bluff or Arthur Moore in Undercity.",
      requirement: "Skill 50 and character level 10.",
      origin: "forever",
    },
    {
      skill: 125,
      cap: 225,
      name: "Expert Leatherworking",
      where: "Una in Thunder Bluff (Horde).",
      requirement: "Skill 125 and character level 20. Without it you're stuck at 150.",
      origin: "forever",
    },
    {
      skill: 200,
      cap: 300,
      name: "Artisan Leatherworking",
      where: "Hahrana Ironhide at Camp Mojache, Feralas (Horde).",
      requirement: "Skill 200 and character level 35. Without it you're stuck at 225.",
      origin: "forever",
    },
  ],
  gathering: {
    name: "Skinning",
    ranks: [
      {
        skill: 1,
        cap: 75,
        name: "Apprentice Skinning",
        where: "Thuwd in Orgrimmar, Mooranta in Thunder Bluff or Rand Rhobart in Brill, Tirisfal Glades.",
        requirement: "No requirement.",
        origin: "forever",
      },
      {
        skill: 50,
        cap: 150,
        name: "Journeyman Skinning",
        where: "Thuwd in Orgrimmar, Mooranta in Thunder Bluff or Rand Rhobart in Brill.",
        requirement: "Skill 50 and character level 10.",
        origin: "forever",
      },
      {
        skill: 125,
        cap: 225,
        name: "Expert Skinning",
        where: "Thuwd in Orgrimmar or Mooranta in Thunder Bluff.",
        requirement: "Skill 125 and character level 20.",
        origin: "forever",
      },
      {
        skill: 200,
        cap: 300,
        name: "Artisan Skinning",
        where: "Kulleg Stonehorn at Camp Mojache, Feralas (in the main building across from the inn).",
        requirement: "Skill 200 and character level 35.",
        origin: "forever",
      },
    ],
  },
  steps: [
    {
      from: 150,
      to: 155,
      craft: "Heavy Armor Kit",
      spellId: 3780,
      count: 8,
      skillColors: [125, 145, 155, 165],
      reagents: [
        {
          quantity: 5,
          name: "Heavy Leather",
          itemId: 4234,
        },
        {
          quantity: 1,
          name: "Fine Thread",
          itemId: 2321,
        },
      ],
      recipeFrom: "Leatherworking trainer.",
      note: "Yellow at 150, so not every craft gives a point.",
      origin: "forever",
    },
    {
      from: 155,
      to: 165,
      craft: "Barbaric Shoulders",
      spellId: 7151,
      count: 10,
      skillColors: [150, 170, 180, 190],
      reagents: [
        {
          quantity: 8,
          name: "Heavy Leather",
          itemId: 4234,
        },
        {
          quantity: 1,
          name: "Cured Heavy Hide",
          itemId: 4236,
        },
        {
          quantity: 2,
          name: "Fine Thread",
          itemId: 2321,
        },
      ],
      recipeFrom: "Leatherworking trainer.",
      note: "",
      origin: "forever",
    },
    {
      from: 165,
      to: 185,
      craft: "Guardian Gloves",
      spellId: 7156,
      count: 20,
      skillColors: [165, 185, 195, 205],
      reagents: [
        {
          quantity: 4,
          name: "Heavy Leather",
          itemId: 4234,
        },
        {
          quantity: 1,
          name: "Cured Heavy Hide",
          itemId: 4236,
        },
        {
          quantity: 1,
          name: "Silken Thread",
          itemId: 4291,
        },
      ],
      recipeFrom: "Leatherworking trainer.",
      note: "The cheapest way through this range.",
      origin: "forever",
    },
    {
      from: 185,
      to: 195,
      craft: "Thick Armor Kit",
      spellId: 10487,
      count: 10,
      skillColors: [175, 195, 205, 215],
      reagents: [
        {
          quantity: 5,
          name: "Thick Leather",
          itemId: 4304,
        },
        {
          quantity: 1,
          name: "Silken Thread",
          itemId: 4291,
        },
      ],
      recipeFrom: "Leatherworking trainer.",
      note: "No Thick Leather yet? Keep making Guardian Gloves; they stay yellow until 195.",
      origin: "forever",
    },
    {
      from: 195,
      to: 210,
      craft: "Nightscape Headband",
      spellId: 10507,
      count: 19,
      skillColors: [180, 200, 210, 220],
      reagents: [
        {
          quantity: 5,
          name: "Thick Leather",
          itemId: 4304,
        },
        {
          quantity: 2,
          name: "Silken Thread",
          itemId: 4291,
        },
      ],
      recipeFrom: "Leatherworking trainer.",
      note: "Turns yellow at 200 and green at 210.",
      origin: "forever",
    },
    {
      from: 210,
      to: 225,
      craft: "Nightscape Pants",
      spellId: 10548,
      count: 15,
      skillColors: [205, 225, 235, 245],
      reagents: [
        {
          quantity: 14,
          name: "Thick Leather",
          itemId: 4304,
        },
        {
          quantity: 4,
          name: "Silken Thread",
          itemId: 4291,
        },
      ],
      recipeFrom: "Leatherworking trainer.",
      note: "Learn Artisan Leatherworking before 225, or your skill stops there.",
      origin: "forever",
    },
    {
      from: 225,
      to: 230,
      craft: "Cured Rugged Hide",
      spellId: 19047,
      count: 6,
      skillColors: [225, 225, 230, 235],
      reagents: [
        {
          quantity: 1,
          name: "Rugged Hide",
          itemId: 8171,
        },
        {
          quantity: 1,
          name: "Refined Deeprock Salt",
          itemId: 15409,
        },
      ],
      recipeFrom: "Leatherworking trainer, 50 silver.",
      note: "Each craft makes 2 hides and needs a Tanning Rack. Keep the hides: every Heavy Scorpid Helm at 270 uses one. Yellow from the start, so bring materials for about 9 crafts to be safe.",
      origin: "forever",
    },
    {
      from: 230,
      to: 240,
      craft: "Nightscape Pants",
      spellId: 10548,
      count: 20,
      skillColors: [205, 225, 235, 245],
      reagents: [
        {
          quantity: 14,
          name: "Thick Leather",
          itemId: 4304,
        },
        {
          quantity: 4,
          name: "Silken Thread",
          itemId: 4291,
        },
      ],
      recipeFrom: "Leatherworking trainer.",
      note: "Yellow until 235, then green. About 20 crafts on average; bring materials for 28 to be safe.",
      origin: "forever",
    },
    {
      from: 240,
      to: 255,
      craft: "Wicked Leather Gauntlets",
      spellId: 19049,
      count: 15,
      skillColors: [235, 255, 265, 275],
      reagents: [
        {
          quantity: 8,
          name: "Rugged Leather",
          itemId: 8170,
        },
        {
          quantity: 1,
          name: "Black Dye",
          itemId: 2325,
        },
        {
          quantity: 1,
          name: "Rune Thread",
          itemId: 14341,
        },
      ],
      recipeFrom:
        "Pattern: Wicked Leather Gauntlets, sold by Werg Thickblade in Tirisfal Glades (Horde) for 1 gold 20 silver. He sells one at a time and restocks.",
      note: "Orange until 255, so every craft gives a point.",
      origin: "forever",
    },
    {
      from: 255,
      to: 260,
      craft: "Heavy Scorpid Bracers",
      spellId: 19048,
      count: 6,
      skillColors: [255, 255, 260, 270],
      reagents: [
        {
          quantity: 4,
          name: "Rugged Leather",
          itemId: 8170,
        },
        {
          quantity: 4,
          name: "Heavy Scorpid Scale",
          itemId: 15408,
        },
        {
          quantity: 1,
          name: "Rune Thread",
          itemId: 14341,
        },
      ],
      recipeFrom: "Pattern sold by Zannok Hidepiercer in Silithus for 1 gold 14 silver.",
      note: "Yellow from the start, so bring materials for about 7 crafts to be safe.",
      origin: "forever",
    },
    {
      from: 260,
      to: 270,
      craft: "Wicked Leather Gauntlets",
      spellId: 19049,
      count: 20,
      skillColors: [235, 255, 265, 275],
      reagents: [
        {
          quantity: 8,
          name: "Rugged Leather",
          itemId: 8170,
        },
        {
          quantity: 1,
          name: "Black Dye",
          itemId: 2325,
        },
        {
          quantity: 1,
          name: "Rune Thread",
          itemId: 14341,
        },
      ],
      recipeFrom: "The pattern you bought from Werg Thickblade at 240.",
      note: "Yellow until 265, then green. About 20 crafts on average; bring materials for 28 to be safe.",
      origin: "forever",
    },
    {
      from: 270,
      to: 300,
      craft: "Heavy Scorpid Helm",
      spellId: 19088,
      count: 33,
      skillColors: [270, 290, 300, 310],
      reagents: [
        {
          quantity: 8,
          name: "Rugged Leather",
          itemId: 8170,
        },
        {
          quantity: 12,
          name: "Heavy Scorpid Scale",
          itemId: 15408,
        },
        {
          quantity: 1,
          name: "Cured Rugged Hide",
          itemId: 15407,
        },
        {
          quantity: 1,
          name: "Rune Thread",
          itemId: 14341,
        },
      ],
      recipeFrom: "Pattern sold by Zannok Hidepiercer in Silithus for 2 gold 37 silver 50 copper.",
      note: "Orange until 290, then yellow. About 33 crafts on average; bring materials for 36 to be safe.",
      origin: "forever",
    },
  ],
  subcrafts: [
    {
      name: "Cured Heavy Hide",
      spellId: 3818,
      reagents: [
        {
          quantity: 1,
          name: "Heavy Hide",
          itemId: 4235,
        },
        {
          quantity: 3,
          name: "Salt",
          itemId: 4289,
        },
      ],
      note: "Trainer recipe. Salt is sold by Leatherworking supply vendors.",
      expandInTotals: true,
    },
    {
      name: "Cured Thick Hide",
      spellId: 10482,
      reagents: [
        {
          quantity: 1,
          name: "Thick Hide",
          itemId: 8169,
        },
        {
          quantity: 1,
          name: "Deeprock Salt",
          itemId: 8150,
        },
      ],
      note: "Trainer recipe at 175. Deeprock Salt comes from mining Mithril.",
      expandInTotals: true,
    },
    {
      name: "Cured Rugged Hide",
      spellId: 19047,
      reagents: [
        {
          quantity: 1,
          name: "Rugged Hide",
          itemId: 8171,
        },
        {
          quantity: 1,
          name: "Refined Deeprock Salt",
          itemId: 15409,
        },
      ],
      note: "Trainer recipe at 225.",
      expandInTotals: true,
      makes: 2,
    },
    {
      name: "Thick Leather",
      spellId: 20650,
      reagents: [
        {
          quantity: 6,
          name: "Heavy Leather",
          itemId: 4234,
        },
      ],
      note: "Trainer recipe at 175 if you have spare Heavy Leather.",
      expandInTotals: false,
    },
    {
      name: "Rugged Leather",
      spellId: 22331,
      reagents: [
        {
          quantity: 6,
          name: "Thick Leather",
          itemId: 4304,
        },
      ],
      note: "Trainer recipe at 225.",
      expandInTotals: false,
    },
  ],
  farming: [
    {
      material: "Light Leather",
      levels: "1-15",
      zone: "Durotar, Mulgore, Tirisfal Glades",
      where:
        "Durotar: Elder Mottled Boar, Dire Mottled Boar, Clattering Scorpid, Armored Scorpid. Mulgore: Prairie Stalker, Prairie Wolf, Flatland Prowler. Tirisfal Glades: Vampiric Duskbat, Greater Duskbat, Mangy Duskbat, Worg.",
      note: "Durotar is the best Horde spot for this range. Creature levels are estimates from the source.",
      origin: "forever",
    },
    {
      material: "Medium Leather",
      levels: "15-20",
      zone: "The Barrens",
      where: "Hecklefang Hyena, Ornery Plainstrider, Sunscale Scytheclaw, Barrens Giraffe",
      note: "Best Horde zone for the 50 to 100 skinning range. Journeyman Skinning at 75 is required to go past 75.",
      origin: "forever",
    },
    {
      material: "Heavy Leather",
      levels: "20-30",
      zone: "The Barrens (best), Hillsbrad Foothills, Ashenvale",
      where:
        "The Barrens: Thunderhead, Stormhide, Hecklefang Stalker, Zhevra Courser, best near Camp Taurajo. Hillsbrad Foothills: Elder Gray Bear, Vicious Gray Bear, Gray Bear, Starving Mountain Lion. Ashenvale: Ashenvale Bear, Elder Shadowhorn Stag, Shadowhorn Stag, Elder Ashenvale Bear.",
      note: "Creature levels about 20 to 27. Hillsbrad and Ashenvale are contested zones, so expect player contact.",
      origin: "forever",
    },
    {
      material: "Heavy Leather",
      levels: "30-40",
      zone: "Thousand Needles (best), Arathi Highlands, Desolace",
      where:
        "Thousand Needles: Saltstone Crystalhide, Scorpid Reaver, Sparkleshell Snapper, Sparkleshell Tortoise (about level 30 to 35). Arathi Highlands: Highland Strider, Highland Thrasher, Giant Plains Creeper, Highland Fleshstalker (about level 30 to 37). Desolace: Gritjaw Basilisk, Raging Thunder Lizard, Scorpashi Snapper (about level 30 to 36).",
      note: "Arathi Highlands is a contested zone. Uldaman (level about 35, Badlands dungeon) is a classic-era option with about 35 leathers per clear.",
      origin: "forever",
    },
    {
      material: "Heavy Leather",
      levels: "30-35",
      zone: "Uldaman (Badlands dungeon)",
      where: "Bats, scorpions, basilisks",
      note: "Classic-era guide: about 35 leather per clear, about 10 runs per hour, suggested player level about 35. Horde safety not stated.",
      origin: "classic",
    },
    {
      material: "Thick Leather",
      levels: "37-41",
      zone: "Stranglethorn Vale, Dustwallow Marsh",
      where:
        "Stranglethorn Vale: Shadowmaw Panther, Stranglethorn Tigress, Jungle Stalker, Jungle Thunderer. Dustwallow Marsh: Drywallow Daggermaw, Mottled Drywallow Crocolisk, Drywallow Snapper, Young Murk Thresher.",
      note: "Both are contested zones. Thick Leather is a drop here, but the Forever source gives no drop rate. Contested zones mean player contact.",
      origin: "forever",
    },
    {
      material: "Thick Leather",
      levels: "40-50",
      zone: "Feralas (best, near Camp Mojache), The Hinterlands, Tanaris",
      where:
        "Feralas: Longtooth Runner, Ironfur Bear, Longtooth Howler, Groddoc Thunderer (level 40 to 50). The Hinterlands: Saltwater Snapjaw, Silvermane Stalker, Silvermane Wolf, Mangy Silvermane (level 41 to 50). Tanaris: Blisterpaw Hyena, Glasshide Gazer, Surf Glider, Scorpid Dunestalker (level 44 to 50).",
      note: "Every zone in the 200 to 250 range is contested. Feralas is also where the Artisan trainer is. Feralas yetis drop Heavy Leather almost exclusively, and Thick Leather only rarely.",
      origin: "forever",
    },
    {
      material: "Thick Leather",
      levels: "40-50",
      zone: "Badlands (near New Kargath)",
      where: "Nyxondra's Broodling",
      note: "Classic-era guide: drops Thick Leather about 90 percent of the time.",
      origin: "classic",
    },
    {
      material: "Rugged Leather",
      levels: "56-58",
      zone: "Winterspring",
      where:
        "Ice Thistle Matriarch and Ice Thistle Patriarch in the Ice Thistle Hills, the yeti hills and cave just southeast of Everlook, around (68, 41). Elder Shardtooth bears north of Everlook, around (59, 22).",
      note: "The best spot to farm alone at level 60. The yetis give Rugged Leather on about 8 skins out of 10, the bears on about 2 out of 3. You need Skinning 290.",
      origin: "forever",
    },
    {
      material: "Rugged Leather",
      levels: "56-60",
      zone: "Eastern Plaguelands, Mount Hyjal",
      where:
        "Eastern Plaguelands: Frenzied Plaguehound and Monstrous Plaguebat in the northern half of the zone, most around (50, 31), and Plagued Swine on the western edge, around (17, 33). Mount Hyjal: Defiling Hound, around (58, 35).",
      note: "Rugged Leather on about 8 skins out of 10. Use these when the Winterspring yetis are taken.",
      origin: "forever",
    },
    {
      material: "Rugged Leather",
      levels: "51-55",
      zone: "Un'Goro Crater",
      where:
        "Diemetradon, Elder Diemetradon, Frenzied Pterrordax, Un'Goro Stomper and Un'Goro Thunderer. The Elder Diemetradons and Frenzied Pterrordaxes are on the western side of the crater, around (36, 43).",
      note: "Rugged Leather on about half of the skins, the rest is Thick Leather. A good spot while you are still leveling.",
      origin: "forever",
    },
  ],
  usefulCrafts: [
    {
      name: "Wolfshead Helm",
      skill: 200,
      why: "Trainer recipe. 18 Thick Leather, 2 Thick Wolfhide, 8 Wicked Claw, 4 Heavy Silken Thread, 2 Cured Thick Hide.",
      itemId: 8345,
      origin: "forever",
    },
    {
      name: "Rugged Armor Kit",
      skill: 225,
      why: "Trainer recipe. Adds armor to a chest, leg, hand or foot piece. 5 Rugged Leather.",
      itemId: 15564,
      origin: "forever",
    },
    {
      name: "Warbear Harness",
      skill: 250,
      why: "Pattern sold by Meilosh in Felwood (Timbermaw Hold). 28 Rugged Leather, 12 Warbear Leather, 1 Rune Thread.",
      itemId: 15064,
      origin: "forever",
    },
  ],
  gold: [
    "No guide has real Forever auction house prices for Leatherworking yet. Check the auction house after the first week before you buy leather in bulk.",
    "Method says that materials are priced at base item values for now because no auction data exists before launch. Check the auction house after the first week before buying in bulk.",
    "Rugged Leather is the largest single material need for the 240 to 300 range (about 568 total), so its price will shape the cost of every Artisan-range craft.",
    "From 210 to 300, Wowhead's planner puts the patterns, trainer recipes and vendor materials (Silken Thread, Black Dye, Rune Thread) at about 54 gold. Leather, hides, salt and scales come on top of that.",
  ],
  sources: [
    {
      title: "WoW Forever Leatherworking Leveling Guide 1-300 (Wowhead, Tried & Tested route)",
      url: "https://www.wowhead.com/forever/profession-leveling-guides/leatherworking?guide=5",
    },
    {
      title: "Leatherworking Overview: Trainers, New Recipes, Specializations (Wowhead, Forever)",
      url: "https://www.wowhead.com/forever/guide/professions/leatherworking-overview-trainer-locations-recipes",
    },
    {
      title: "WoW Forever Leatherworking Leveling Guide 1-300 (Rankedboost)",
      url: "https://rankedboost.com/world-of-warcraft/forever/professions/leatherworking-leveling/",
    },
    {
      title: "Leatherworking Leveling Guide (WoW Professions, Forever)",
      url: "https://www.wow-professions.com/forever/leatherworking-leveling-guide",
    },
    {
      title: "Leatherworking in WoW Forever: Leveling Guide and Trainers (Method)",
      url: "https://www.method.gg/wow-forever/leatherworking-in-wow-forever-leveling-guide-and-trainers",
    },
    {
      title: "Leatherworking profession (Metabot, Forever)",
      url: "https://metabot.gg/en/wow-forever/professions/leatherworking",
    },
    {
      title: "Forever leatherworking patterns (Warcraft Wiki)",
      url: "https://warcraft.wiki.gg/wiki/Forever_leatherworking_patterns",
    },
    {
      title: "Una, Expert Leatherworking trainer (WoW Professions, Forever)",
      url: "https://www.wow-professions.com/forever/npc/una",
    },
    {
      title: "WoW Forever Skinning Leveling Guide 1-300 (Rankedboost)",
      url: "https://rankedboost.com/world-of-warcraft/forever/professions/skinning-leveling/",
    },
    {
      title: "Heavy Leather Farming (WoW Professions, Classic-era)",
      url: "https://www.wow-professions.com/farming/heavy-leather-farming",
    },
    {
      title: "Thick Leather Farming (WoW Professions, Classic-era)",
      url: "https://www.wow-professions.com/farming/thick-leather-farming",
    },
    {
      title: "WoW Forever Leatherworking Recipes (Seemeta, beta-era, search result only)",
      url: "https://seemeta.com/en/wow-forever/professions/leatherworking",
    },
    {
      title: "WoW Forever all new profession changes (Mobalytics, search result only)",
      url: "https://mobalytics.gg/wow-forever/guides/wow-forever-all-new-profession-changes",
    },
  ],
};
