// Forever Codex guide data. The website and the addon are both built from this package.
// Facts read from Wowhead's Forever guides by Zephan (Affliction stat priority and rotation pages, updated 2026/12/01
// and 2026/11/11) and Blizzard's WoW: Forever beta development notes (November 2). Paraphrased, not quoted.
import type { Mechanic } from "../../combat/combat.types.ts";
import type { DeepDiveInfo } from "../classes.types.ts";

const STAT_PRIORITY = "Zephan, Affliction stat priority";
const ROTATION = "Zephan, Affliction rotation and cooldowns";
const BLIZZARD = "Blizzard, WoW: Forever beta development notes";

/** What changed from Classic, from the guides and the beta notes. */
export const mechanics: readonly Mechanic[] = [
  {
    title: "Breaking Fear",
    text: "DoT ticks are small and rarely break Fear. The first hit of Immolate sometimes does, and a Shadow Bolt on the feared mob often does.",
    source: "Zephan, Affliction leveling guide",
  },
  {
    title: "Your demon in raids",
    text: "Demons take 50% less damage from boss AoE, so the Sayaad lasts longer in raids.",
    source: "Zephan, Affliction talent builds",
  },
  {
    title: "DoT ticks can crit",
    text: "Classic DoTs could not critically strike. In Forever, Crit adds damage to Corruption and Bane of Agony as well as to direct hits.",
    source: STAT_PRIORITY,
  },
  {
    title: "Pandemic and Ruin",
    text: "Pandemic (Affliction) and Ruin (Destruction) raise the critical damage of Affliction spells. Pandemic at 3/3 gives 200% critical damage on Corruption, Bane of Agony, Bane of Doom and the drains.",
    source: STAT_PRIORITY,
  },
  {
    title: "Spell Pierce",
    text: "A new stat that lowers the target's resistance, and can push it below zero. It adds little to DoTs, but counts in full on Wrack.",
    source: STAT_PRIORITY,
  },
  {
    title: "Partial resists",
    text: "Partial resists come in 10% steps, the same as Wrath, not the Classic 25%, 50% and 75% steps. Resistance affects DoTs one tenth as much as direct spells.",
    source: STAT_PRIORITY,
  },
  {
    title: "Spirit",
    text: "Spirit is worth more than in Classic, because Life Tap scales with it.",
    source: STAT_PRIORITY,
  },
  {
    title: "Life Tap tooltip",
    text: "The tooltip was corrected. It now states the amount of Life converted and says only that it scales with Spirit.",
    source: BLIZZARD,
  },
  {
    title: "Voidwalker Sacrifice",
    text: "Sacrifice now scales with 10% of the Warlock's spell healing.",
    source: BLIZZARD,
  },
];

/** How the level 60 rotation works, step by step (the Wrack build). */
const rotation: readonly Mechanic[] = [
  {
    title: "Wrack is a channel",
    text: "Wrack ticks every second while you channel it. During the channel, Corruption, Siphon Life and Bane of Agony on the target tick twice as fast. Soul Siphon adds 12% to Wrack for each of those three DoTs, so have all three up before you channel.",
    source: ROTATION,
  },
  {
    title: "The pull",
    text: "Cast Shadow Bolt before the tank's first hit. Then Amplify Curse with Bane of Agony, then your assigned Curse, then Corruption and Siphon Life.",
    source: ROTATION,
  },
  {
    title: "Bane of Agony",
    text: "Used on every fight. Bane of Doom is not, because Wrack does not speed it up and it does not count for Soul Siphon.",
    source: ROTATION,
  },
  {
    title: "Shadow Bolt",
    text: "Only for Shadow Trance procs, which are instant casts.",
    source: ROTATION,
  },
  {
    title: "Life Tap",
    text: "Cast it right after a full Wrack, once mana drops below about 40%.",
    source: ROTATION,
  },
  {
    title: "Stopping Wrack",
    text: "Stop Wrack when a higher-priority spell comes due. Recasting it keeps the ticks it had left, so stopping early costs little.",
    source: ROTATION,
  },
  {
    title: "Curses and Soul Siphon",
    text: "Curses no longer count for Soul Siphon.",
    source: ROTATION,
  },
  {
    title: "Demon",
    text: "The Wrack build sacrifices the Imp (Demonic Sacrifice) for extra Shadow damage, and plays without a demon.",
    source: ROTATION,
  },
  {
    title: "Cooldowns",
    text: "Use them as soon as Bane of Agony, Corruption and Siphon Life are up, and again whenever they come off cooldown.",
    source: ROTATION,
  },
  {
    title: "Mana",
    text: "Life Tap costs health, not mana. Spirit regeneration starts five seconds after you last spend mana. Wrack gives no regeneration while it channels, so a Life Tap right after the Wrack gets the regeneration as well.",
    source: STAT_PRIORITY,
  },
  {
    title: "Hit past the cap",
    text: "Affliction is limited by Hit. Once Hit reaches the cap, it does nothing, so swap it for Spell Power or Crit.",
    source: STAT_PRIORITY,
  },
];

export const deepDive: DeepDiveInfo = {
  bearMath: false,
  professions: [],
  rotation,
};
