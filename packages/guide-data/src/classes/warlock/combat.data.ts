// Forever Codex guide data. The website and the addon are both built from this package.
// Sources: Zephan's Affliction and Demonology leveling guides (Wowhead Forever) and the level 60 rotation and
// stat priority pages. The guide has no macros or keybinds, so those lists are empty.
import type {
  EmergencyButton,
  Mechanic,
  PriorityListInfo,
  PriorityStep,
  Rotation,
  SpellInfo,
  StatPriority,
} from "../../combat/combat.types.ts";

export const rotation: Rotation = {
  prePull: [
    "Send your demon in when you pull. A Voidwalker holds the enemy for you until level 20, then a Succubus (the Sayaad) from level 20.",
  ],
  singleTarget: [
    { action: "Corruption", when: "On every mob." },
    { action: "Immolate", when: "On mobs with a lot of health." },
    { action: "Bane of Agony", when: "If the mob lives long enough for it to ramp up." },
    { action: "Curse of the Elements", when: "From level 40 (rank 3), cast it first." },
    { action: "Siphon Life", when: "Once you have the talent." },
    { action: "Drain Life", when: "Filler: your wand before level 30, then Drain Life (rank 3 or higher)." },
    { action: "Life Tap", when: "When you have health to spare and are low on mana." },
    { action: "Wand", when: "Finish a mob once it is low. Don't start a channel or DoT for the last few ticks." },
  ],
  cleave: [
    { action: "Fear", when: "Two mobs: DoT the first one, then Fear it." },
    { action: "Corruption", when: "On both mobs." },
    { action: "Drain Life", when: "Fill on the second mob. Fear the first one again whenever Fear ends." },
    { action: "Life Tap", when: "Whenever you have health to spare." },
    { action: "Wand", when: "Filler before level 30." },
  ],
  aoe: [
    { action: "Corruption", when: "On the way in, on every mob." },
    { action: "Hellfire", when: "At the pack. It burns you too, so tell the healer first." },
    { action: "Life Tap", when: "When your mana runs low and your health allows it." },
  ],
  defensive: [
    { action: "Death Coil", when: "Emergency escape and self-heal (level 42)." },
    { action: "Howl of Terror", when: "For pulls that go wrong (level 40)." },
    { action: "Drain Life", when: "If a mob turns on you, keep channeling: Drain Life heals the damage back." },
  ],
  formsTitle: "",
  forms: [],
};

export const priorityListInfo: readonly PriorityListInfo[] = [
  { key: "single", label: "One enemy" },
  {
    key: "cleave",
    label: "Two enemies (Fear juggle)",
    notes: [
      "Pull two mobs. Your demon holds one while the other is feared and takes damage from your DoTs.",
      "Brands and Searing Pain are not used by this build.",
    ],
  },
  {
    key: "aoe",
    label: "Packs (AoE)",
    notes: [
      "Use it on dungeon trash. Let the group hold the pack in one place first, and tell the healer before Hellfire.",
    ],
  },
  {
    key: "wrack",
    label: "Level 60 (Wrack build)",
    notes: [
      "From level 47 with the Wrack talent. This build sacrifices the Imp and plays without a demon, so it is for the level 60 rotation only.",
    ],
  },
];

/** Spells that the priority lists and emergency buttons name, with their Wowhead icon and Forever spell ID. */
export const spells: Readonly<Record<string, SpellInfo>> = {
  "Shadow Bolt": { icon: "spell_shadow_shadowbolt", spellId: 686 },
  Immolate: { icon: "spell_fire_immolation", spellId: 348 },
  Corruption: { icon: "spell_shadow_abominationexplosion", spellId: 172 },
  "Bane of Agony": { icon: "spell_shadow_curseofsargeras", spellId: 980 },
  "Siphon Life": { icon: "spell_shadow_requiem", spellId: 18265 },
  "Drain Life": { icon: "spell_shadow_lifedrain02", spellId: 689 },
  "Life Tap": { icon: "spell_shadow_burningspirit", spellId: 1454 },
  Fear: { icon: "spell_shadow_possession", spellId: 5782 },
  "Curse of the Elements": { icon: "warlock_curse_shadow", spellId: 440892 },
  "Curse of Recklessness": { icon: "spell_shadow_unholystrength", spellId: 704 },
  Hellfire: { icon: "spell_fire_incinerate", spellId: 1949 },
  "Death Coil": { icon: "spell_shadow_deathcoil", spellId: 6789 },
  "Howl of Terror": { icon: "spell_shadow_deathscream", spellId: 5484 },
  Wrack: { icon: "ability_deathknight_hemorrhagicfever", spellId: 1316697 },
  "Amplify Curse": { icon: "spell_shadow_contagion", spellId: 18288 },
};

/** The priority lists on the rotation page, keyed like `priorityListInfo`. Each step names one of `spells`. */
export const priorityLists: Readonly<Record<string, readonly PriorityStep[]>> = {
  single: [
    { spell: "Corruption", text: "On every mob.", unlock: { level: 4 } },
    {
      spell: "Curse of the Elements",
      text: "From level 40 (rank 3), cast it first.",
      unlock: { level: 20 },
    },
    {
      spell: "Bane of Agony",
      text: "If the mob lives long enough for it to ramp up.",
      unlock: { level: 8 },
    },
    { spell: "Immolate", text: "On mobs with a lot of health.", unlock: { level: 1 } },
    { spell: "Siphon Life", text: "Once you have the talent.", unlock: { talent: "siphonLife" } },
    {
      spell: "Drain Life",
      text: "Filler from level 30 (rank 3 or higher). Before 30, use your wand.",
      unlock: { level: 14 },
    },
    {
      spell: "Life Tap",
      text: "When you have health to spare and are low on mana.",
      unlock: { level: 6 },
    },
  ],
  cleave: [
    { spell: "Fear", text: "Two mobs: DoT the first one, then Fear it.", unlock: { level: 8 } },
    { spell: "Corruption", text: "On both mobs.", unlock: { level: 4 } },
    {
      spell: "Bane of Agony",
      text: "If the mobs live long enough for it to ramp up.",
      unlock: { level: 8 },
    },
    { spell: "Immolate", text: "On mobs with a lot of health.", unlock: { level: 1 } },
    {
      spell: "Drain Life",
      text: "Fill on the second mob. Fear the first one again whenever Fear ends.",
      unlock: { level: 14 },
    },
    {
      spell: "Life Tap",
      text: "Whenever you have health to spare.",
      unlock: { level: 6 },
    },
  ],
  aoe: [
    {
      spell: "Corruption",
      text: "On the way in, on every mob. Recast it on mobs that will live long enough.",
      unlock: { level: 4 },
    },
    {
      spell: "Hellfire",
      text: "At the pack: channel it. It burns you too, so tell the healer first and stay in their line of sight.",
      unlock: { level: 30 },
    },
    {
      spell: "Life Tap",
      text: "When your mana runs low and your health allows it.",
      unlock: { level: 6 },
    },
  ],
  wrack: [
    {
      spell: "Amplify Curse",
      text: "Cast it with Bane of Agony whenever it is ready, not with less than 12 seconds left on Bane of Agony.",
      unlock: { talent: "amplifyCurse" },
    },
    {
      spell: "Curse of the Elements",
      text: "The curse you are assigned. With no assignment: Curse of the Elements when more of the raid are casters, Curse of Recklessness when more are melee.",
      unlock: { level: 20 },
    },
    { spell: "Corruption", text: "Refresh when the DoT ends.", unlock: { level: 4 } },
    { spell: "Siphon Life", text: "Refresh when the DoT ends.", unlock: { talent: "siphonLife" } },
    {
      spell: "Wrack",
      text: "Channel it and stop when something higher on the list is due. Have Corruption, Siphon Life and Bane of Agony up first: Soul Siphon adds 12% per DoT.",
      unlock: { talent: "wrack" },
    },
    {
      spell: "Bane of Agony",
      text: "On every fight. Never Bane of Doom.",
      unlock: { level: 8 },
    },
    {
      spell: "Shadow Bolt",
      text: "Only with a Shadow Trance proc. It is instant, so use it right away.",
      unlock: { level: 1 },
    },
    {
      spell: "Life Tap",
      text: "Right after a full Wrack, once mana is below about 40% and the fight needs more.",
      unlock: { level: 6 },
    },
  ],
};

export const emergencyButtons: readonly EmergencyButton[] = [
  { spell: "Death Coil", text: "Emergency escape and self-heal.", level: 42 },
  { spell: "Howl of Terror", text: "For pulls that go wrong.", level: 40 },
  {
    spell: "Curse of Recklessness",
    text: "If a feared mob runs the wrong way, it stops respecting Fear and comes back. This curse makes it ignore Fear.",
    level: 14,
  },
  {
    spell: "Drain Life",
    text: "If a mob turns on you, keep channeling: Drain Life heals the damage back.",
    level: 14,
  },
];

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
];

export const statPriority: StatPriority = {
  priority:
    "Spell Power / +Shadow Damage > Crit Chance > Hit Chance (cap about 12% from gear with 5/5 Suppression) > Haste > Spell Pierce > Intellect > Spirit",
  defense: "Not covered in this guide.",
  note: "This is the level 60 order for the Wrack build. Warlock simulation tools put 1% Crit at about 9 Spell Power (11 for the SM Ruin build), ahead of 1% Hit. Hit is worth about 7.5 Spell Power per 1% until the cap. The guide gives no stat priority for leveling.",
};

export const macros = [] as const;
export const keybinds = [] as const;
