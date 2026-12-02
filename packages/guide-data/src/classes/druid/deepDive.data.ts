// Forever Codex guide data. The website and the addon are both built from this package.
import type { DeepDiveInfo } from "../classes.types.ts";

/** The Feral druid's Deep dive: bear math on the page, and profession and account notes. */
export const deepDive: DeepDiveInfo = {
  bearMath: true,
  professions: [
    {
      title: "While leveling",
      text: "Leatherworking and Skinning. Skin the animals you kill, then make your own leather armor, armor kits, and later the Wolfshead Helm and the Warbear pieces.",
    },
    {
      title: "At 60",
      text: "Many tanks switch to Engineering plus Leatherworking. Engineering bombs (Sapper Charges) reportedly work in bear form in Forever.",
    },
    { title: "Always", text: "Cooking, First Aid and Fishing. They don't use up a profession slot." },
    {
      title: "Camping",
      text: "Forever lets you set up a camp with useful items. Wowhead recommends the Fish Bowl (more stats), First Aid Kit, Sharpening Wheel, Lodestone and Camp Tent (rested experience).",
    },
    {
      title: "Legacy points",
      text: "Forever's account-wide bonuses. Spend the first 5 on Thrill of Adventure, the next 5 on Well Rested, then Talented, then the rest on Thrill of Adventure.",
    },
  ],
  rotation: [],
};
