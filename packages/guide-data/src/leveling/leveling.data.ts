// Forever Codex guide data. The website and the addon are both built from this package.
import type { RouteStep } from "./leveling.types.ts";

export const route: readonly RouteStep[] = [
  {
    levels: {
      min: 13,
      max: 16,
    },
    zones: "Durotar, then The Barrens",
    hub: "Razor Hill, then the Crossroads",
    how: "After Zephras Isle, a skycutter (a flying transport) drops you off in Thunder Bluff.",
    notes: "Do the Ragefire Chasm dungeon in Orgrimmar, and pick up the Wailing Caverns quests at the Crossroads.",
    changedInForever: false,
  },
  {
    levels: {
      min: 17,
      max: 20,
    },
    zones: "The Barrens",
    hub: "Crossroads (Horde town in the middle of the Barrens)",
    how: "Walk or fly to the Crossroads.",
    notes: "Quest around the Crossroads and run Wailing Caverns once with its quests.",
    changedInForever: false,
  },
  {
    levels: {
      min: 20,
      max: 21,
    },
    zones: "The Barrens",
    hub: "Crossroads",
    how: "You're already here.",
    notes:
      "Finish only the quests close to the Crossroads, then leave. The rest of the Barrens gives less experience per quest than the next zones, so finishing the whole zone isn't worth it.",
    changedInForever: false,
  },
  {
    levels: {
      min: 21,
      max: 22,
    },
    zones: "Your Cat Form quest",
    hub: "Thunder Bluff / Moonglade",
    how: "Fly from the Crossroads to Thunder Bluff.",
    notes: "Do the Cat Form quest line your trainer gives you at level 20. It's a short chain, not a leveling zone.",
    foreverNote:
      "Forever changed the druid form quests. Guides disagree on which towns the steps are in, so follow your quest log.",
    changedInForever: true,
  },
  {
    levels: {
      min: 22,
      max: 24,
    },
    zones: "Stonetalon Mountains",
    hub: "Sun Rock Retreat",
    how: "Fly to Sun Rock Retreat (or walk north-west from the Barrens).",
    notes: "Work through the Stonetalon quests, then head east into Ashenvale.",
    changedInForever: false,
  },
  {
    levels: {
      min: 24,
      max: 26,
    },
    zones: "Ashenvale",
    hub: "Splintertree Post (Horde camp in eastern Ashenvale), plus Zoram'gar Outpost on the west coast",
    how: "Walk from Stonetalon Mountains, or fly to Splintertree Post.",
    notes:
      "Do the Ashenvale quests. Blackfathom Deeps (dungeon, about level 24 to 32) is on the west coast near Zoram'gar Outpost.",
    changedInForever: false,
  },
  {
    levels: {
      min: 26,
      max: 28,
    },
    zones: "Hillsbrad Foothills",
    hub: "Tarren Mill",
    how: "Take the zeppelin from Orgrimmar to Undercity, then fly to Tarren Mill.",
    notes:
      "Finish the Hillsbrad quests. Shadowfang Keep (dungeon, about level 22 to 30) is nearby in Silverpine Forest.",
    foreverNote: "Forever adds a new dungeon nearby: City of Dalaran in the Alterac Mountains (about level 28 to 33).",
    changedInForever: false,
  },
  {
    levels: {
      min: 28,
      max: 31,
    },
    zones: "Thousand Needles",
    hub: "Freewind Post",
    how: "Fly to Freewind Post.",
    notes:
      "Finish the Thousand Needles quests. Razorfen Kraul (dungeon, about level 29 to 38) is at the south end of the Barrens.",
    changedInForever: false,
  },
  {
    levels: {
      min: 31,
      max: 34,
    },
    zones: "Arathi Highlands",
    hub: "Hammerfall",
    how: "Fly to Hammerfall.",
    notes:
      "Do the Arathi quests around Hammerfall. Scarlet Monastery (dungeon, about level 30 to 45) is in Tirisfal Glades. From level 33 you can also try Riverglades, the new Forever zone (see level 41).",
    changedInForever: false,
  },
  {
    levels: {
      min: 34,
      max: 37,
    },
    zones: "Stranglethorn Vale",
    hub: "Grom'gol Base Camp",
    how: "Take the zeppelin from Orgrimmar to Grom'gol.",
    notes:
      "Quest until most of the zone's quests turn green (too low to be worth it), then move on. You don't need to finish everything.",
    foreverNote: "Forever adds a new dungeon for these levels: The Drowned City (about level 35 to 40).",
    changedInForever: false,
  },
  {
    levels: {
      min: 37,
      max: 39,
    },
    zones: "Desolace",
    hub: "Shadowprey Village",
    how: "Fly to Shadowprey Village on the west coast.",
    notes:
      "Come here late, not at 30. The centaur and demon areas are full of mobs around level 35 to 40, and the new quest chain that starts with Valley of Bones needs level 35. Your trainer teaches Travel Form at 30, which makes getting around much faster.",
    foreverNote:
      "Changed in Forever: the new Gelkis and Magram quests (starting with Valley of Bones) need level 35, up from 30 in the beta. Most guides list Desolace as 30 to 40 using Classic numbers, which is too early in practice.",
    changedInForever: true,
  },
  {
    levels: {
      min: 39,
      max: 40,
    },
    zones: "Badlands",
    hub: "Kargath",
    how: "Fly to Kargath.",
    notes: "Finish the Badlands quests. Uldaman (dungeon, about level 35 to 45) is here.",
    changedInForever: false,
  },
  {
    levels: {
      min: 40,
      max: 41,
    },
    zones: "Tanaris",
    hub: "Gadgetzan",
    how: "Fly to Gadgetzan.",
    notes: "Do the Tanaris quests close to Gadgetzan, then go to Riverglades.",
    changedInForever: false,
  },
  {
    levels: {
      min: 41,
      max: 43,
    },
    zones: "Riverglades",
    hub: "Rog'mar (Horde camp, per one guide)",
    how: "Guides say a boat from Gadgetzan's port goes there. Check in game.",
    notes: "A new zone with more than 150 quests. Move on when its quests turn green.",
    foreverNote:
      "New in Forever. Guides put it at about level 35 to 44 and disagree on how you get there. Krol'dok Stronghold, a new dungeon (level 40 to 45), is here.",
    changedInForever: true,
  },
  {
    levels: {
      min: 43,
      max: 45,
    },
    zones: "Dustwallow Marsh",
    hub: "Brackenwall Village (Horde town in the north of the marsh)",
    how: "Fly to Brackenwall Village.",
    notes: "Do the Dustwallow quests.",
    foreverNote: "Forever adds a new dungeon here: Alcaz Island Prison (about level 48 to 53), for later.",
    changedInForever: false,
  },
  {
    levels: {
      min: 45,
      max: 47,
    },
    zones: "Feralas",
    hub: "Camp Mojache",
    how: "Fly to Camp Mojache.",
    notes:
      "Finish the Feralas quests. Zul'Farrak (in Tanaris) and Maraudon (in Desolace) are the dungeons for these levels.",
    changedInForever: false,
  },
  {
    levels: {
      min: 47,
      max: 49,
    },
    zones: "The Hinterlands",
    hub: "Revantusk Village (Horde troll village on the east coast)",
    how: "Fly to Revantusk Village.",
    notes: "Finish the Hinterlands quests.",
    changedInForever: false,
  },
  {
    levels: {
      min: 49,
      max: 51,
    },
    zones: "Searing Gorge",
    hub: "Thorium Point",
    how: "Fly to Thorium Point (or to Kargath and walk north).",
    notes: "Do the Searing Gorge quests. Blackrock Depths (dungeon, level 52 and up) is next door.",
    changedInForever: false,
  },
  {
    levels: {
      min: 51,
      max: 53,
    },
    zones: "Un'Goro Crater",
    hub: "Marshal's Refuge (neutral camp in the north of the crater)",
    how: "Fly to Marshal's Refuge.",
    notes: "Finish the Un'Goro quests. Great place to skin: the dinosaurs drop Thick and Rugged Leather.",
    changedInForever: false,
  },
  {
    levels: {
      min: 53,
      max: 55,
    },
    zones: "Azshara",
    hub: "Valormok (Horde camp in the west of Azshara)",
    how: "Fly to Valormok.",
    notes:
      "Do the Azshara quests. Felwood (Bloodvenom Post) is a good alternative, and it's where you start Timbermaw Hold reputation.",
    foreverNote: "Forever adds a new dungeon in Azshara: Blackmaw Hold (level 55 to 60).",
    changedInForever: false,
  },
  {
    levels: {
      min: 55,
      max: 57,
    },
    zones: "Burning Steppes",
    hub: "Flame Crest",
    how: "Fly to Flame Crest.",
    notes: "Finish the Burning Steppes quests. Western and Eastern Plaguelands are good alternatives.",
    changedInForever: false,
  },
  {
    levels: {
      min: 57,
      max: 60,
    },
    zones: "Winterspring",
    hub: "Everlook",
    how: "Fly to Everlook.",
    notes: "Quest to level 60. Then head to Mount Hyjal.",
    foreverNote: "Mount Hyjal is the new Forever zone for level 60, per one guide.",
    changedInForever: true,
  },
];
