// Forever Codex guide data. The website and the addon are both built from this package.
// Orc racial traits in WoW: Forever, from Wowhead's Forever racial traits listing and the spell tooltips (nether), read 2026-12-02.
import type { Racial } from "../../setup/setup.types.ts";

export const racials: readonly Racial[] = [
  {
    name: "Blood Fury",
    text: "Instant, 2 min cooldown. Increases Attack Power and Spell Power by 10% for 15 sec.",
  },
  {
    name: "Hardiness",
    text: "Duration of Stun effects on you reduced by 20%.",
  },
  {
    name: "Command",
    text: "Requires Warlock. Damage dealt by Hunter and Warlock pets increased by 5%.",
  },
];
