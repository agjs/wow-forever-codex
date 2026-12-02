// Forever Codex guide data. The website and the addon are both built from this package.
import type { Source, WowheadLinks } from "../../common/index.ts";
import type { Meta } from "../../meta/meta.types.ts";

export const meta: Meta = {
  patch: "1.60.1",
  updated: "2026-12-02",
  race: "Orc (Horde)",
  finalBuild: "41 / 7 / 3 (Affliction, no respec: Wrack at 47)",
  talentCalculatorUrl: "https://www.wowhead.com/forever/talent-calc/warlock/vgakgd25500323135201351-00050002-03_t0",
};

export const sources: readonly Source[] = [
  {
    title: "Wowhead: Affliction Warlock leveling (Zephan, 2026-11-11)",
    url: "https://www.wowhead.com/forever/guide/classes/warlock/affliction/dps-leveling-tips",
  },
  {
    title: "Wowhead: Demonology Warlock leveling (Zephan, 2026-11-06)",
    url: "https://www.wowhead.com/forever/guide/classes/warlock/demonology/dps-leveling-tips",
  },
  {
    title: "Wowhead: Affliction level 60 rotation and cooldowns (Zephan, 2026-11-11)",
    url: "https://www.wowhead.com/forever/guide/classes/warlock/affliction/rotation-cooldowns-pve-dps",
  },
  {
    title: "Wowhead: Affliction level 60 stat priority (Zephan, 2026-12-01)",
    url: "https://www.wowhead.com/forever/guide/classes/warlock/affliction/stat-priority-pve-dps",
  },
  {
    title: "Wowhead: Warlock leveling guide (Serenal, 2026-11-24)",
    url: "https://www.wowhead.com/forever/guide/classes/warlock/leveling-guide",
  },
  {
    title: "Wowhead Forever Talent Calculator",
    url: "https://www.wowhead.com/forever/talent-calc/warlock",
  },
];

/** Spells and items named in guide text that no other part of the guide links. Name -> Wowhead path. */
export const extraLinks: WowheadLinks = {};
