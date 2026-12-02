// Forever Codex guide data. The website and the addon are both built from this package.
import type { Gold } from "./gold.types.ts";

/** Gold facts that hold for every character: riding costs and trainers, and general tips. No bands, no profession. */
export const sharedGold: Omit<Gold, "bands"> = {
  mount: {
    text: "You can start riding at level 40. Riding is bought from your race's riding trainer, and it is taught per character, not per account. The level 40 purchase is Apprentice Riding for 100 gold. The Horde riding trainers are Kildar in Orgrimmar (Valley of Honor), Xar'Ti in Sen'jin Village (Durotar), Kar Stormsinger in Bloodhoof Village (Mulgore), and Velma Warnam in Brill (Tirisfal Glades). The mount vendors for each race are listed separately (for example Ogunaro Wolfrunner for Orc). The level 60 purchase is Journeyman Riding for 1,000 gold. Two sources say it includes a swift (epic) mount, and one says that is not confirmed yet. Extra epic colors cost 200 gold each. A 10 percent discount on riding training for players with Honored reputation with their home faction is listed by some sources, but it is not confirmed and Blizzard has not published it. Bartering does not reduce training costs, but it still works on mounts. Practical savings target: have 100 gold by level 40 and about 1,100 gold by level 60 to cover both riding ranks, plus extra colors. The riding prices come from beta client data and were confirmed by Forever-specific guides in the November 9 snapshots, but Blizzard has not published them, so check them on launch day.",
    origin: "forever",
  },
  mountSummary: [
    { title: "Level 40", text: "Apprentice Riding costs 100 gold." },
    {
      title: "Level 60",
      text: "Journeyman Riding costs 1,000 gold. Two guides say it includes a fast (epic) mount; not confirmed yet.",
    },
    { title: "Save", text: "100 gold by level 40, about 1,100 gold by level 60." },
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
  ],
  sources: [
    {
      title: "ConquestCapped: WoW Forever Mount Cost and Riding Skill Guide",
      url: "https://conquestcapped.com/guides/wow-forever/wow-forever-mount-cost/",
    },
    { title: "mmonster: Riding in WoW Forever", url: "https://mmonster.co/wow-forever/guides/mounts/riding" },
    {
      title: "ConquestCapped: WoW Forever Gold Making Guide",
      url: "https://conquestcapped.com/guides/wow-forever/wow-forever-gold-making/",
    },
    {
      title: "LePrestore: WoW Forever Gold Farming Guide 2026",
      url: "https://leprestore.com/guides/world-of-warcraft-forever/wow-forever-gold-farming-guide/",
    },
  ],
};
