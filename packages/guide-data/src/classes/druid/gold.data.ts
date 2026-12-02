// Forever Codex guide data. The website and the addon are both built from this package.
import type { Gold } from "../../gold/gold.types.ts";

export const gold: Gold = {
  mount: {
    text: "You can start riding at level 40. Riding is bought from your race's riding trainer, and it is taught per character, not per account. The level 40 purchase is Apprentice Riding for 100 gold. It comes with your first basic mount, so you do not buy a separate mount. Extra colors of that basic mount cost 20 gold each. The Horde riding trainers are Kildar in Orgrimmar (Valley of Honor), Xar'Ti in Sen'jin Village (Durotar), Kar Stormsinger in Bloodhoof Village (Mulgore), and Velma Warnam in Brill (Tirisfal Glades). The mount vendors for each race are listed separately (for example Ogunaro Wolfrunner for Orc). Skyborne use one shared trainer, Genn Fairweather at Fairweather Stables near Valanaar on Zephras Isle. The level 60 purchase is Journeyman Riding for 1,000 gold. Two sources say it includes a swift (epic) mount, and one says that is not confirmed yet. Extra epic colors cost 200 gold each. A 10 percent discount on riding training for players with Honored reputation with their home faction is listed by some sources, but it is not confirmed and Blizzard has not published it. Bartering does not reduce training costs, but it still works on mounts. Practical savings target: have 100 gold by level 40 and about 1,100 gold by level 60 to cover both riding ranks, plus extra colors. Warlocks and Paladins get their mount through class quests, so this does not apply to a Feral Druid. The riding prices come from beta client data and were confirmed by Forever-specific guides in the November 9 snapshots, but Blizzard has not published them, so check them on launch day.",
    origin: "forever",
  },
  mountSummary: [
    {
      title: "Level 40",
      text: "Apprentice Riding costs 100 gold and includes your first mount. Skyborne learn it from Genn Fairweather at Fairweather Stables near Valanaar, Zephras Isle.",
    },
    {
      title: "Level 60",
      text: "Journeyman Riding costs 1,000 gold. Two guides say it includes a fast (epic) mount; not confirmed yet.",
    },
    {
      title: "Save",
      text: "100 gold by level 40, about 1,100 gold by level 60.",
    },
  ],
  bands: [
    {
      levels: {
        min: 20,
        max: 30,
      },
      sell: [
        "Light Leather (a basic leather from skinning beasts) sells for about 65 copper per piece in the November 6 to 9 snapshots. Sell it on the auction house rather than vendoring it.",
        "Medium Leather (a mid-tier leather from skinning) sells for about 1 silver 80 copper per piece. Sell it rather than crafting armor kits with it, because one tracker says a Medium Armor Kit loses about 2 silver 45 copper per craft on the auction house (European Alliance, November 8).",
        "Leatherworking can make bags. The Light Leather Reagent Bag (a bag for crafting materials) needs 8 Light Leather, 1 Cured Light Hide and 3 Coarse Thread. The Kodo Hide Bag (a bag made from Kodo leather) needs 3 Thin Kodo Leather, 4 Light Leather and 1 Coarse Thread, and it is learned at Leatherworking 35. Bags are not confirmed to be profitable, so price-check the auction house before crafting one.",
        "Oily Blackmouth (a common fish caught in water) had a median auction house price of about 58 copper on Normal Alliance US on November 7. Firefin Snapper (a fish used for Fire Oil) had a lowest buyout of 50 copper on US PvP Alliance. Deviate Fish (a fish used in cooking and elixirs) sells to vendors for 4 copper, and one realm listed it at 87 copper on the auction house. Stonescale Eel (a fish used for Stonescale Oil) has no confirmed Forever price yet, so check its live price first.",
        "Cooked fish (fish cooked with the Cooking profession) sold for about 1 silver at quest hubs in the beta, so cook fish you catch while leveling.",
        "Pristine Leather (a rare leather from skinning) is worth keeping. A single piece sold for about 1 silver 60 copper in the beta. Do not vendor it.",
      ],
      farm: [
        "Skinning beasts while questing is the main gold plan. Skinning is one of the cheapest professions to level, and Skinning training costs only 10 copper.",
        "Humanoid enemies (people and goblins that are not beasts) drop Wool Cloth (a cloth from humanoid kills) and green items (uncommon-quality gear). This is a general rule, and no specific zone was confirmed.",
      ],
      saveFor:
        "Save 100 gold for Apprentice Riding at level 40. Also start saving for the Journeyman Riding 1,000 gold cost. Skip the optional caster spell ranks at the trainer to save gold.",
    },
    {
      levels: {
        min: 30,
        max: 40,
      },
      sell: [
        "Blue Pearls (a rare pearl from Stranglethorn Vale, used in the Pearl Diving quest in the Badlands) sold for about 40 silver each on November 9. A vendor pays only 50 copper, so sell them on the auction house.",
        "Heavy Leather (a tough leather from skinning) sells for about 2 silver 63 copper and Thick Leather (a rarer leather from skinning) sells for about 4 silver 20 copper on European prices from November 8. Sell both on the auction house.",
        "Hold expensive Bind on Equip items (items that bind to you when equipped and sell on the auction house) until buyers can afford them.",
      ],
      farm: [
        "Dustwallow Marsh has crocolisks and Noxious spiders at levels 35 to 41. This is the densest Heavy Leather farm in the Classic data, but the Forever drop rate is not confirmed.",
        "Stranglethorn Vale and the Badlands (levels 35 to 45) are suggested for Thick Leather if Thick is expensive on your server.",
        "Keep leveling instead of farming at level 38. Loot from higher level enemies grows with each level, and your quest XP usually beats a single isolated farm.",
      ],
      saveFor:
        "Save 100 gold for Apprentice Riding by level 40 if you have not already. Keep the 1,000 gold for Journeyman Riding for later.",
    },
    {
      levels: {
        min: 40,
        max: 50,
      },
      sell: [
        "Thick Leather and Rugged Leather (a rarer leather from skinning, found at levels 205 to 260 of skinning skill) sell for about 4 silver 20 copper or more on the auction house. Sell raw leather rather than crafting, unless a recipe clearly beats the material price.",
        "Blue Pearls from Stranglethorn Vale still sold for about 40 silver. Check the auction house before vendoring any Blue Pearls.",
      ],
      farm: [
        "Skinning the Rabid Blisterpaws and Glasshide Petrifiers in southwest Tanaris (levels 47 to 49) gives about 0.76 Thick Leather and 0.21 Rugged Leather per skin in the Classic data. Use this as a rough guide only.",
        "Feralas, Tanaris, the Hinterlands and Un'Goro Crater are the level-appropriate zones named by guides for skinning. These are not verified Forever hotspots.",
        "Un'Goro Crater is named for Thick Leather at skinning skill 235, and the Thick and Rugged skins are mostly in Feralas, Tanaris and the Hinterlands.",
      ],
      saveFor:
        "Save for Journeyman Riding (1,000 gold) at level 60. Do not spend gold on class spell ranks or the Gift of Galloping (a travel spell that costs 150 gold at level 60) until you know the mount cost.",
    },
    {
      levels: {
        min: 50,
        max: 60,
      },
      sell: [
        "Thick Leather and Rugged Leather continue to sell well, with Thick at about 4 silver 20 copper on European prices from November 8. Sell on the auction house.",
        "Scarce materials (rare reagents that are harder to find) are Pyrite (a mining ore), Frilled Lichen (a herb) and Pristine Leather. Their drop rates and launch prices are not confirmed.",
        "Cooking food and consumables can sell well to groups that need them. This is a guess from the beta and is not confirmed for launch.",
      ],
      farm: [
        "Tanaris, Feralas, Un'Goro Crater, Felwood, the Plaguelands and Winterspring are level-appropriate zones named by guides. None of them are verified Forever gold farms.",
        "Skinning in Un'Goro Crater at skinning skill 235 is the best-supported Thick Leather route named by the guides.",
        "Fishing and cooking are cheap ways to add gold if you already have the skill. Fishing at skill 225 gave some beta players over 10 gold per hour, mostly from rare catches, so this is not a reliable average.",
      ],
      saveFor:
        "Save 1,000 gold for Journeyman Riding (level 60, includes a swift mount if confirmed). Save another 200 gold for each extra epic color. The Reins of the Pack Kodo (a level 60 mount) can be bought with 6,000 Merchant's Favor (a faction currency, not gold), which is worth knowing if you run short of gold.",
    },
    {
      levels: {
        min: 60,
        max: 60,
      },
      sell: [
        "Consumables that dungeon groups, PvP players and raiders buy regularly (potions, food, enchanting materials and some reagents). This is a demand guess from the beta and is not measured income.",
        "The raids open on December 9, 2026, so post sale items before then. One guide advises posting before the first raids.",
        "Keep most of your gold on a bank alt (a second character used only to store gold and items), so you do not lose it to listing mistakes.",
      ],
      farm: [
        "Dungeon groups and raids are the main way to earn gold at level 60, but the guides say no verified gold-per-hour numbers exist yet.",
        "Blizzard has promised more gold from activities at level 60, but no details are confirmed.",
      ],
      saveFor:
        "Journeyman Riding (1,000 gold) if you have not bought it yet, plus 200 gold per extra epic mount color. Keep 1,000 to 1,300 gold in total for riding.",
    },
  ],
  general: [
    {
      title: "Merchant's Favor is not gold",
      text: "Merchant's Favor is a separate faction currency. You earn it by filling Waylaid Crates (sealed boxes that ask for a bundle of materials) and turning them in at your faction camp. You cannot exchange Merchant's Favor for gold. Horde players turn crates in to Dokimi outside the Crossroads in the Barrens.",
      origin: "forever",
    },
    {
      title: "Unfilled crates can be sold",
      text: "Unfilled Waylaid Crates are not soulbound, so you can sell them on the auction house. Early in the beta, crates sold for 1 to 2 silver and later sold for 15 to 49 silver.",
      origin: "forever",
    },
    {
      title: "Bartering does not cover training",
      text: "The Bartering perk (a Legacy Point perk that lowers vendor prices) no longer reduces training or repair costs from the October 15 beta build. It still reduces mount costs.",
      origin: "forever",
    },
    {
      title: "Crafted items were nerfed",
      text: "In the October 15 beta, crafted weapons, armor and bars were cut between 20 and 75 percent in value. Crafting for sale is less profitable than it was in Classic, so check the auction house before crafting.",
      origin: "forever",
    },
    {
      title: "Skinning limits",
      text: "In the October 1 beta, skinning was limited to one beast per creature. Skinning a second time on the same creature does not give extra leather.",
      origin: "forever",
    },
    {
      title: "Bags and armor kits",
      text: "Leatherworking can make bags and armor kits. Armor kits are cheap to sell to vendors and are not profitable on the auction house in the November 8 snapshot. Bags sell, but margins are not confirmed.",
      origin: "forever",
    },
  ],
  sources: [
    {
      title: "ConquestCapped: WoW Forever Mount Cost and Riding Skill Guide",
      url: "https://conquestcapped.com/guides/wow-forever/wow-forever-mount-cost/",
    },
    {
      title: "mmonster: Riding in WoW Forever",
      url: "https://mmonster.co/wow-forever/guides/mounts/riding",
    },
    {
      title: "ConquestCapped: WoW Forever Gold Making Guide",
      url: "https://conquestcapped.com/guides/wow-forever/wow-forever-gold-making/",
    },
    {
      title: "LePrestore: WoW Forever Gold Farming Guide 2026",
      url: "https://leprestore.com/guides/world-of-warcraft-forever/wow-forever-gold-farming-guide/",
    },
    {
      title: "AHledger: Oily Blackmouth (WoW Forever price)",
      url: "https://ahledger.com/items/6358-oily-blackmouth",
    },
    {
      title: "ForeverMastery: Medium Armor Kit (mats, cost and profit)",
      url: "https://forevermastery.com/en/recipes/2165-medium-armor-kit",
    },
    {
      title: "WCLBox WoW Forever Database: Light Leather Reagent Bag pattern",
      url: "https://wowforever.wclbox.com/en/wupin/277716",
    },
    {
      title: "wow.gg: WoW Forever Leatherworking Guide",
      url: "https://wow.gg/professions/forever/leatherworking",
    },
    {
      title: "The Forever Guides: WoW Forever Fishing Guide",
      url: "https://theforeverguides.com/professions/fishing/",
    },
    {
      title: "BootyBayBroker: Firefin Snapper WoW Forever AH Price",
      url: "https://bootybaybroker.com/forever/item/6359/firefin-snapper",
    },
  ],
};
