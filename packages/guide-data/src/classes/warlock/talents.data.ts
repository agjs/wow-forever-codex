// Forever Codex guide data. The website and the addon are both built from this package.
// Generated from Wowhead's Forever talent calculator (Warlock) and the spell tooltips. Only rank 1 text is
// known for each talent: `descriptions` holds that rank 1 text alone, so the page must not show it for higher ranks.
import type {
  Talent,
  TalentFilter,
  TalentSummary,
  TalentTree,
  TalentTreeBackgrounds,
  TalentTreeNames,
} from "../../talents/talents.types.ts";

export const talentTreeNames: TalentTreeNames = {
  affliction: "Affliction",
  demonology: "Demonology",
  destruction: "Destruction",
};

/** Wowhead's Classic talent backgrounds: 261 (shadow, Affliction), 381 (summoning circle, Demonology), 301 (fire, Destruction). */
export const talentTreeBackgrounds: TalentTreeBackgrounds = { affliction: 261, demonology: 381, destruction: 301 };

export const talentTree: TalentTree = {
  affliction: [
    {
      key: "improvedLifeTap",
      name: "Improved Life Tap",
      spellId: 18182,
      row: 0,
      column: 0,
      icon: "spell_shadow_burningspirit",
      maxRank: 2,
      descriptions: ["Increases the amount of Mana awarded by your Life Tap spell by 0%."],
    },
    {
      key: "suppression",
      name: "Suppression",
      spellId: 18174,
      row: 0,
      column: 1,
      icon: "spell_shadow_unsummonbuilding",
      maxRank: 5,
      descriptions: ["Improves your chance to hit by 5% and reduces all threat you generate by 20%."],
    },
    {
      key: "improvedCorruption",
      name: "Improved Corruption",
      spellId: 17810,
      row: 0,
      column: 2,
      icon: "spell_shadow_abominationexplosion",
      maxRank: 5,
      descriptions: [
        "Reduces the casting time of your Corruption spell by 2 sec and increases the damage it deals by 10%.",
      ],
    },
    {
      key: "grimReach",
      name: "Grim Reach",
      spellId: 18218,
      row: 1,
      column: 0,
      icon: "spell_shadow_callofbone",
      maxRank: 2,
      descriptions: ["Increases the range of your Affliction spells by 20%."],
    },
    {
      key: "soulHarvest",
      name: "Soul Harvest",
      spellId: 437032,
      row: 1,
      column: 1,
      icon: "inv_elemental_primal_shadow",
      maxRank: 2,
      descriptions: [
        "Killing a non-trivial target afflicted by your Drain Soul increases your Mana regeneration by 100% for 10 sec and allows 100% of normal Mana regeneration to continue while casting.",
      ],
    },
    {
      key: "improvedDrains",
      name: "Improved Drains",
      spellId: 403511,
      row: 1,
      column: 2,
      icon: "spell_shadow_haunting",
      maxRank: 3,
      descriptions: [
        "Increases Health drained, damage done, or Mana drained by your Drain Life, Drain Soul, and Drain Mana spells by 20%.",
      ],
    },
    {
      key: "improvedBaneOfAgony",
      name: "Improved Bane of Agony",
      spellId: 18827,
      row: 2,
      column: 0,
      icon: "spell_shadow_curseofsargeras",
      maxRank: 2,
      descriptions: ["Increases the damage done by your Bane of Agony by 2%."],
    },
    {
      key: "felConcentration",
      name: "Fel Concentration",
      spellId: 17783,
      row: 2,
      column: 1,
      icon: "spell_shadow_fingerofdeath",
      maxRank: 3,
      descriptions: [
        "Gives your Drain Life, Drain Mana, Drain Soul, and Wrack spells a 70% chance to not lose casting time when you take damage.",
      ],
    },
    {
      key: "amplifyCurse",
      name: "Amplify Curse",
      spellId: 18288,
      row: 2,
      column: 2,
      icon: "spell_shadow_contagion",
      maxRank: 1,
      descriptions: [
        "Increases the effect of your next Curse of Weakness or Bane of Agony by 50%, or your next Curse of Exhaustion by 20%. Lasts 30 sec.",
      ],
    },
    {
      key: "pandemic",
      name: "Pandemic",
      spellId: 427712,
      row: 2,
      column: 3,
      icon: "spell_shadow_unstableaffliction_2",
      maxRank: 3,
      descriptions: [
        "Increases the critical strike damage bonus of your Corruption, Bane of Agony, Bane of Doom, Drain Soul, Drain Life, Siphon Life, and Wrack spells by 100%.",
      ],
    },
    {
      key: "malevolence",
      name: "Malevolence",
      spellId: 1310949,
      row: 3,
      column: 0,
      icon: "spell_shadow_focusedpower",
      maxRank: 5,
      descriptions: ["Increases the critical effect chance of your Shadow spells by 5%."],
    },
    {
      key: "nightfall",
      name: "Nightfall",
      spellId: 18094,
      row: 3,
      column: 1,
      icon: "spell_shadow_twilight",
      maxRank: 2,
      descriptions: [
        "Gives your Corruption, Drain Soul, Drain Life, and Wrack spells a 4% chance to cause you to enter a Shadow Trance after damaging the opponent. The Shadow Trance reduces the casting time of your next Shadow Bolt spell by 100%.",
      ],
    },
    {
      key: "curseOfExhaustion",
      name: "Curse of Exhaustion",
      spellId: 18223,
      row: 3,
      column: 2,
      icon: "spell_shadow_grimward",
      maxRank: 1,
      descriptions: [
        "Reduces the target's movement speed by 30% for 12 sec. Only one Curse per Warlock can be active on any one target.",
      ],
      requires: "amplifyCurse",
    },
    {
      key: "siphonLife",
      name: "Siphon Life",
      spellId: 18265,
      row: 4,
      column: 1,
      icon: "spell_shadow_requiem",
      maxRank: 1,
      descriptions: ["Transfers 11 health from the target to the caster every 3 sec. Lasts 30 sec."],
    },
    {
      key: "soulSiphon",
      name: "Soul Siphon",
      spellId: 17804,
      row: 4,
      column: 2,
      icon: "spell_shadow_lifedrain02",
      maxRank: 3,
      descriptions: [
        "Increases the damage done or health drained by your Drain Life, Drain Soul, and Wrack spells by 12% per each of your Corruption, Siphon Life, and Bane of Agony effects active on the target, up to a maximum increase of 36%.",
      ],
    },
    {
      key: "shadowMastery",
      name: "Shadow Mastery",
      spellId: 18271,
      row: 5,
      column: 2,
      icon: "spell_shadow_shadetruesight",
      maxRank: 5,
      descriptions: ["Increases the damage dealt or life drained by your Shadow spells by 2%."],
    },
    {
      key: "wrack",
      name: "Wrack",
      spellId: 1316697,
      row: 6,
      column: 1,
      icon: "ability_deathknight_hemorrhagicfever",
      maxRank: 1,
      descriptions: [
        "Tears the target apart from within for 6 sec, inflicting 60 Shadow damage every 1 sec. While channeling, your Siphon Life, Corruption, and Bane of Agony effects on the target deal their periodic damage 100% faster.",
      ],
      requires: "siphonLife",
    },
  ],
  demonology: [
    {
      key: "improvedHealthFunnel",
      name: "Improved Health Funnel",
      spellId: 18703,
      row: 0,
      column: 0,
      icon: "spell_shadow_lifedrain",
      maxRank: 2,
      descriptions: [
        "Increases the amount of health transferred by your Health Funnel spell by 40%, reduces its health cost by 30%, and reduces all threat your Health Funnel generates by 100%. Allows Health Funnel to be used regardless of your demon's health.",
      ],
    },
    {
      key: "improvedImp",
      name: "Improved Imp",
      spellId: 18694,
      row: 0,
      column: 1,
      icon: "spell_shadow_summonimp",
      maxRank: 3,
      descriptions: [
        "Increases the damage of your Imp's Firebolt spell by 30% and the effect of its Fire Shield spell by 30%.",
      ],
    },
    {
      key: "demonicEmbrace",
      name: "Demonic Embrace",
      spellId: 18697,
      row: 0,
      column: 2,
      icon: "spell_shadow_metamorphosis",
      maxRank: 5,
      descriptions: ["Increases your total Stamina by 15%."],
    },
    {
      key: "unholyPower",
      name: "Unholy Power",
      spellId: 18769,
      row: 0,
      column: 3,
      icon: "spell_shadow_shadowworddominate",
      maxRank: 5,
      descriptions: [
        "Increases all damage done by your Imp, Voidwalker, Succubus, Incubus, and Felhunter pets by 10%.",
      ],
    },
    {
      key: "demonicAegis",
      name: "Demonic Aegis",
      spellId: 1235316,
      row: 1,
      column: 0,
      icon: "spell_shadow_ragingscream",
      maxRank: 2,
      descriptions: ["Increases the effectiveness of your Demon Skin and Demon Armor spells by 30%."],
    },
    {
      key: "improvedVoidwalker",
      name: "Improved Voidwalker",
      spellId: 18705,
      row: 1,
      column: 1,
      icon: "spell_shadow_summonvoidwalker",
      maxRank: 3,
      descriptions: [
        "Increases the effectiveness of your Voidwalker's Torment, Consume Shadows, Sacrifice, and Suffering spells by 30%.",
      ],
    },
    {
      key: "felVitality",
      name: "Fel Vitality",
      spellId: 18731,
      row: 1,
      column: 2,
      icon: "spell_shadow_demonictactics",
      maxRank: 3,
      descriptions: [
        "Increases the maximum health and Mana of your Imp, Voidwalker, Succubus, Incubus, and Felhunter by 15%, and increases your maximum Mana by 15%.",
      ],
    },
    {
      key: "demonicEnergies",
      name: "Demonic Energies",
      spellId: 1225214,
      row: 1,
      column: 3,
      icon: "spell_shadow_felmending",
      maxRank: 2,
      descriptions: [
        "You heal your pet for 15% of all spell damage you deal. When you gain Mana from Life Tap, your summoned demon gains 100% of the Mana you gain.",
      ],
    },
    {
      key: "improvedSayaad",
      name: "Improved Sayaad",
      spellId: 18754,
      row: 2,
      column: 0,
      icon: "ability_warlock_randomizesuccubusincubus",
      maxRank: 3,
      descriptions: [
        "Increases the effect of your Succubus' and Incubus' Lash of Pain and Soothing Kiss spells by 30%, and increases the duration of your Succubus' and Incubus' Seduction and Lesser Invisibility spells by 30%.",
      ],
    },
    {
      key: "demonicSacrifice",
      name: "Demonic Sacrifice",
      spellId: 18788,
      row: 2,
      column: 1,
      icon: "spell_shadow_psychicscream",
      maxRank: 1,
      descriptions: [
        "When activated, sacrifices your summoned Demon to enhance the opposing aspect of your power, granting you an effect that lasts 2 hrs. The effect is canceled if any Demon is summoned. Imp: Increases your Shadow damage by 15%. Voidwalker: Restores 2% of your total Mana every 4 sec. Succubus/Incubus: Increases your Fire damage by 15%. Felhunter: Restores 3% of your total Health every 4 sec.",
      ],
    },
    {
      key: "masterSummoner",
      name: "Master Summoner",
      spellId: 18709,
      row: 2,
      column: 2,
      icon: "spell_shadow_impphaseshift",
      maxRank: 2,
      descriptions: [
        "Reduces the casting time of your Imp, Voidwalker, Succubus, Incubus, and Felhunter Summoning spells by 4 sec and the Mana cost by 40%.",
      ],
    },
    {
      key: "decimation",
      name: "Decimation",
      spellId: 440870,
      row: 3,
      column: 0,
      icon: "spell_fire_fireball02",
      maxRank: 2,
      descriptions: [
        "Reduces the cooldown of your Soul Fire spell by 90%. When you cast Shadow Bolt or Searing Pain on an enemy below 35% health, they deal 0% increased damage, and for the next 10 sec your Soul Fire spell has its cast time reduced by 40% and costs no Soul Shards.",
      ],
    },
    {
      key: "felDomination",
      name: "Fel Domination",
      spellId: 18708,
      row: 3,
      column: 2,
      icon: "spell_nature_removecurse",
      maxRank: 1,
      descriptions: [
        "Your next Imp, Voidwalker, Succubus, Incubus, or Felhunter Summon spell has its casting time reduced by 6 sec and its Mana cost reduced by 50%.",
      ],
      requires: "masterSummoner",
    },
    {
      key: "demonicBrand",
      name: "Demonic Brand",
      spellId: 1293695,
      row: 3,
      column: 3,
      icon: "ability_demonhunter_chaoticimprint_fire",
      maxRank: 3,
      descriptions: [
        "Your Searing Pain generates 50% less threat and brands the target for 10 sec. Your pet's next 3 attacks against the target deal [((( 60 - 26) * 1.5) + 14 + (0.078 * ((Shadow spell power)))) * ( 1 * 1 * 1 )] to [((( 60 - 26) * 1.5) + 17 + (0.078 * ((Shadow spell power)))) * ( 1 * 1 * 1 )] Fire or Shadow damage based on the pet. If Shadow damage is dealt, it has high threat.",
      ],
    },
    {
      key: "improvedFelhunter",
      name: "Improved Felhunter",
      spellId: 1225217,
      row: 4,
      column: 0,
      icon: "spell_shadow_summonfelhunter",
      maxRank: 3,
      descriptions: [
        "Increases the Attack Power reduction of your Felhunter's Tainted Blood, the healing of its Devour Magic, and the detection level of its Paranoia by 30%, and reduces the cooldown of its Spell Lock by 6 sec.",
      ],
    },
    {
      key: "soulLink",
      name: "Soul Link",
      spellId: 19028,
      row: 4,
      column: 1,
      icon: "spell_shadow_gathershadows",
      maxRank: 1,
      descriptions: [
        "When active, 30% of all damage taken by the caster is taken by your Imp, Voidwalker, Succubus, Incubus, or Felhunter Demon instead. In addition, both the Demon and the master will inflict 3% more damage. Lasts as long as the Demon is active.",
      ],
      requires: "demonicSacrifice",
    },
    {
      key: "demonicKnowledge",
      name: "Demonic Knowledge",
      spellId: 412732,
      row: 4,
      column: 2,
      icon: "spell_shadow_improvedvampiricembrace",
      maxRank: 3,
      descriptions: [
        "Increases your spell damage and your Demon pet's spell damage by up to 100% of your level while you have a summoned Demon pet active.",
      ],
    },
    {
      key: "masterDemonologist",
      name: "Master Demonologist",
      spellId: 23785,
      row: 5,
      column: 2,
      icon: "spell_shadow_shadowpact",
      maxRank: 5,
      descriptions: [
        "Grants both the Warlock and the summoned demon an effect as long as that demon is active. Imp - Increases Fire damage done by 10%. Voidwalker - Reduces Physical damage taken by 10%. Succubus/Incubus - Increases Shadow damage done by 10%. Felhunter - Reduces Magic damage taken by 10%.",
      ],
    },
    {
      key: "demonicPact",
      name: "Demonic Pact",
      spellId: 425464,
      row: 6,
      column: 1,
      icon: "inv_ability_soulharvesterwarlock_demonicsoul",
      maxRank: 1,
      descriptions: [
        "Your Demonic Sacrifice effect is no longer cancelled by summoning a different Demon pet. Resummoning the sacrificed pet will still cancel the effect.",
      ],
      requires: "soulLink",
    },
  ],
  destruction: [
    {
      key: "destructiveReach",
      name: "Destructive Reach",
      spellId: 17917,
      row: 0,
      column: 0,
      icon: "spell_shadow_corpseexplode",
      maxRank: 2,
      descriptions: ["Increases the range of your Destruction spells by 20%."],
    },
    {
      key: "improvedShadowBolt",
      name: "Improved Shadow Bolt",
      spellId: 17793,
      row: 0,
      column: 1,
      icon: "spell_shadow_shadowbolt",
      maxRank: 5,
      descriptions: [
        "Your Shadow Bolt critical strikes increase Shadow damage taken by the target from your attacks by 0% for 12 sec.",
      ],
    },
    {
      key: "bane",
      name: "Bane",
      spellId: 17788,
      row: 0,
      column: 2,
      icon: "spell_shadow_deathpact",
      maxRank: 5,
      descriptions: [
        "Reduces the casting time of your Shadow Bolt, Immolate, and Incinerate spells by 1 sec and your Soul Fire spell by 2 sec.",
      ],
    },
    {
      key: "moltenSkin",
      name: "Molten Skin",
      spellId: 1225220,
      row: 1,
      column: 0,
      icon: "ability_mage_moltenarmor",
      maxRank: 5,
      descriptions: ["Reduces all damage taken by 10%."],
    },
    {
      key: "cataclysm",
      name: "Cataclysm",
      spellId: 17778,
      row: 1,
      column: 1,
      icon: "spell_fire_windsofwoe",
      maxRank: 3,
      descriptions: ["Reduces the Mana cost of your Destruction spells by 10%."],
    },
    {
      key: "aftermath",
      name: "Aftermath",
      spellId: 18119,
      row: 1,
      column: 2,
      icon: "spell_fire_fire",
      maxRank: 5,
      descriptions: [
        "Increases the initial damage of your Immolate spell by 50% and your Conflagrate spell has a 100% chance to Daze the target, reducing the target's movement speed by 50% for 5 sec.",
      ],
    },
    {
      key: "ruin",
      name: "Ruin",
      spellId: 17959,
      row: 2,
      column: 1,
      icon: "spell_shadow_shadowwordpain",
      maxRank: 5,
      descriptions: ["Increases the critical strike damage bonus of your Destruction spells by 100%."],
    },
    {
      key: "shadowburn",
      name: "Shadowburn",
      spellId: 17877,
      row: 2,
      column: 2,
      icon: "spell_shadow_scourgebuild",
      maxRank: 1,
      descriptions: [
        "Reagents: Soul Shard Instantly blasts the target for 65 to 74 Shadow damage. If a non-trivial target dies within 8 sec of being hit with Shadowburn, the caster gains a Soul Shard.",
      ],
    },
    {
      key: "intensity",
      name: "Intensity",
      spellId: 18135,
      row: 3,
      column: 0,
      icon: "spell_fire_lavaspawn",
      maxRank: 3,
      descriptions: ["Gives your Destruction spells a 70% chance to not lose casting time when you take damage."],
    },
    {
      key: "agonizingFlames",
      name: "Agonizing Flames",
      spellId: 17927,
      row: 3,
      column: 1,
      icon: "spell_fire_soulburn",
      maxRank: 3,
      descriptions: [
        "Increases the critical strike chance of your Searing Pain spell by 10% and the damage done by all your Destruction spells by 10%.",
      ],
    },
    {
      key: "conflagrate",
      name: "Conflagrate",
      spellId: 1293817,
      row: 3,
      column: 2,
      icon: "spell_fire_fireball",
      maxRank: 1,
      descriptions: [
        "Ignites a target that is already afflicted by your Immolate spell, dealing 88 to 111 Fire damage and consuming your Immolate effect.",
      ],
    },
    {
      key: "pyroclasm",
      name: "Pyroclasm",
      spellId: 18073,
      row: 4,
      column: 0,
      icon: "spell_fire_volcano",
      maxRank: 2,
      descriptions: [
        "Gives your Soul Fire spell a 26% chance to Stun the target for 3 sec, and your Rain of Fire and Hellfire spells a 26% chance over their duration to Stun targets they damage for 3 sec.",
      ],
      requires: "intensity",
    },
    {
      key: "baneOfHavoc",
      name: "Bane of Havoc",
      spellId: 1225228,
      row: 4,
      column: 1,
      icon: "ability_warlock_baneofhavoc",
      maxRank: 1,
      descriptions: [
        "Afflicts the target for 5 min, causing 15% of all damage done by the Warlock to other targets to also be dealt to the cursed target. Bane of Havoc is limited to 1 target, and only one Bane per Warlock can be active on any one target.",
      ],
    },
    {
      key: "fireAndBrimstone",
      name: "Fire and Brimstone",
      spellId: 412751,
      row: 4,
      column: 2,
      icon: "spell_fire_meteorstorm",
      maxRank: 3,
      descriptions: ["Increases the critical strike chance of your Conflagrate spell by 25%."],
      requires: "conflagrate",
    },
    {
      key: "shadowAndFlame",
      name: "Shadow and Flame",
      spellId: 426316,
      row: 5,
      column: 2,
      icon: "spell_fire_playingwithfire",
      maxRank: 5,
      descriptions: [
        "Hitting an enemy with Conflagrate increases all Shadow damage you deal by 10% for 20 sec, and hitting an enemy with Shadowburn increases all Fire damage you deal by 10% for 20 sec. In addition, Conflagrate has a 100% chance not to consume Immolate, and Shadowburn has a 100% chance to instantly refund a Soul Shard.",
      ],
    },
    {
      key: "incinerate",
      name: "Incinerate",
      spellId: 412758,
      row: 6,
      column: 1,
      icon: "spell_fire_burnout",
      maxRank: 1,
      descriptions: [
        "Deals 100 to 114 Fire damage to your target and an additional 25% damage if the target is afflicted by Immolate.",
      ],
      requires: "baneOfHavoc",
    },
  ],
};

/** The talent to take at each level, from 10 to 60: the Affliction build with no respec (41 / 7 / 3). */
export const talentOrder: readonly string[] = [
  "improvedCorruption", // 10 Improved Corruption 1
  "improvedCorruption", // 11 Improved Corruption 2
  "improvedCorruption", // 12 Improved Corruption 3
  "improvedCorruption", // 13 Improved Corruption 4
  "improvedCorruption", // 14 Improved Corruption 5
  "suppression", // 15 Suppression 1
  "suppression", // 16 Suppression 2
  "suppression", // 17 Suppression 3
  "unholyPower", // 18 Unholy Power 1
  "unholyPower", // 19 Unholy Power 2
  "unholyPower", // 20 Unholy Power 3
  "unholyPower", // 21 Unholy Power 4
  "unholyPower", // 22 Unholy Power 5
  "demonicEnergies", // 23 Demonic Energies 1
  "demonicEnergies", // 24 Demonic Energies 2
  "improvedDrains", // 25 Improved Drains 1
  "improvedDrains", // 26 Improved Drains 2
  "improvedDrains", // 27 Improved Drains 3
  "amplifyCurse", // 28 Amplify Curse 1
  "improvedBaneOfAgony", // 29 Improved Bane of Agony 1
  "improvedBaneOfAgony", // 30 Improved Bane of Agony 2
  "suppression", // 31 Suppression 4
  "suppression", // 32 Suppression 5
  "pandemic", // 33 Pandemic 1
  "pandemic", // 34 Pandemic 2
  "pandemic", // 35 Pandemic 3
  "improvedLifeTap", // 36 Improved Life Tap 1
  "siphonLife", // 37 Siphon Life 1
  "soulSiphon", // 38 Soul Siphon 1
  "soulSiphon", // 39 Soul Siphon 2
  "soulSiphon", // 40 Soul Siphon 3
  "improvedLifeTap", // 41 Improved Life Tap 2
  "shadowMastery", // 42 Shadow Mastery 1
  "shadowMastery", // 43 Shadow Mastery 2
  "shadowMastery", // 44 Shadow Mastery 3
  "shadowMastery", // 45 Shadow Mastery 4
  "shadowMastery", // 46 Shadow Mastery 5
  "wrack", // 47 Wrack 1
  "malevolence", // 48 Malevolence 1
  "malevolence", // 49 Malevolence 2
  "malevolence", // 50 Malevolence 3
  "malevolence", // 51 Malevolence 4
  "malevolence", // 52 Malevolence 5
  "felConcentration", // 53 Fel Concentration 1
  "felConcentration", // 54 Fel Concentration 2
  "felConcentration", // 55 Fel Concentration 3
  "nightfall", // 56 Nightfall 1
  "nightfall", // 57 Nightfall 2
  "improvedShadowBolt", // 58 Improved Shadow Bolt 1
  "improvedShadowBolt", // 59 Improved Shadow Bolt 2
  "improvedShadowBolt", // 60 Improved Shadow Bolt 3
];

/** Notes on the talent order, keyed by level. The alternatives come from the guide, not a second full build. */
export const talentOrderNotes: Readonly<Record<string, string>> = {
  "10": "Improved Corruption first. The guide takes it for instant Corruption.",
  "15": "Suppression: better chance to hit and less threat. Its last two points come at 31 and 32.",
  "20": "Unholy Power now, just before your Succubus (the Sayaad) at 20.",
  "37": "Siphon Life comes late on purpose: the guide says other talents come first.",
  "40": "Alternative: the guide's Respec at 40 build resets your talents here and takes Wrack at 40 (31 points in Affliction). It gives no order for the levels after 40.",
  "47": "Wrack: the first level with 30 points in Affliction, without giving up any Demonology points.",
  "58": "The last three points go into Destruction (Improved Shadow Bolt).",
};

export const talents: Readonly<Record<string, Talent>> = {
  improvedCorruption: {
    key: "improvedCorruption",
    name: "Improved Corruption",
    spellId: 17810,
    tree: "affliction",
    row: 0,
    column: 2,
    maxRank: 5,
    rankOneText: "Reduces the casting time of your Corruption spell by 2 sec and increases the damage it deals by 10%.",
    effects: [],
    value: 5,
    why: "Makes Corruption faster to cast, and adds damage. The guide's first talent: it gives instant Corruption, which it says adds a lot of mobility.",
  },
  suppression: {
    key: "suppression",
    name: "Suppression",
    spellId: 18174,
    tree: "affliction",
    row: 0,
    column: 1,
    maxRank: 5,
    rankOneText: "Improves your chance to hit by 5% and reduces all threat you generate by 20%.",
    effects: [],
    value: 4,
    why: "Improves your chance to hit and cuts the threat you make. The guide takes 3 points at 15 to 17 and 2 more at 31 and 32, to reduce misses and threat.",
  },
  unholyPower: {
    key: "unholyPower",
    name: "Unholy Power",
    spellId: 18769,
    tree: "demonology",
    row: 0,
    column: 3,
    maxRank: 5,
    rankOneText: "Increases all damage done by your Imp, Voidwalker, Succubus, Incubus, and Felhunter pets by 10%.",
    effects: [],
    value: 4,
    why: "Your demon pets deal more damage. The guide times it just before your Succubus (the Sayaad) at 20, so the demon hits as hard as it can.",
  },
  demonicEnergies: {
    key: "demonicEnergies",
    name: "Demonic Energies",
    spellId: 1225214,
    tree: "demonology",
    row: 1,
    column: 3,
    maxRank: 2,
    rankOneText:
      "You heal your pet for 15% of all spell damage you deal. When you gain Mana from Life Tap, your summoned demon gains 100% of the Mana you gain.",
    effects: [],
    value: 3,
    why: "Your demon heals from your spell damage and gets part of the mana from Life Tap. The guide lists it as a core talent.",
  },
  improvedDrains: {
    key: "improvedDrains",
    name: "Improved Drains",
    spellId: 403511,
    tree: "affliction",
    row: 1,
    column: 2,
    maxRank: 3,
    rankOneText:
      "Increases Health drained, damage done, or Mana drained by your Drain Life, Drain Soul, and Drain Mana spells by 20%.",
    effects: [],
    value: 3,
    why: "Drain Life becomes stronger, and Drain Life is your filler from level 30. The guide takes these points in your late 20s.",
  },
  amplifyCurse: {
    key: "amplifyCurse",
    name: "Amplify Curse",
    spellId: 18288,
    tree: "affliction",
    row: 2,
    column: 2,
    maxRank: 1,
    rankOneText:
      "Increases the effect of your next Curse of Weakness or Bane of Agony by 50%, or your next Curse of Exhaustion by 20%. Lasts 30 sec.",
    effects: [],
    value: 3,
    why: "Makes your next Curse of Weakness or Bane of Agony hit harder. A single point, taken at 28, that the guide lists as core.",
  },
  improvedBaneOfAgony: {
    key: "improvedBaneOfAgony",
    name: "Improved Bane of Agony",
    spellId: 18827,
    tree: "affliction",
    row: 2,
    column: 0,
    maxRank: 2,
    rankOneText: "Increases the damage done by your Bane of Agony by 2%.",
    effects: [],
    value: 2,
    why: "Bane of Agony does more damage. Not in the guide's core list, but its order takes two points at 29 and 30.",
  },
  pandemic: {
    key: "pandemic",
    name: "Pandemic",
    spellId: 427712,
    tree: "affliction",
    row: 2,
    column: 3,
    maxRank: 3,
    rankOneText:
      "Increases the critical strike damage bonus of your Corruption, Bane of Agony, Bane of Doom, Drain Soul, Drain Life, Siphon Life, and Wrack spells by 100%.",
    effects: [],
    value: 3,
    why: "Adds a critical strike damage bonus to your damage over time spells and drains. The guide's order takes three points at 33 to 35.",
  },
  improvedLifeTap: {
    key: "improvedLifeTap",
    name: "Improved Life Tap",
    spellId: 18182,
    tree: "affliction",
    row: 0,
    column: 0,
    maxRank: 2,
    rankOneText: "Increases the amount of Mana awarded by your Life Tap spell by 0%.",
    effects: [],
    value: 2,
    why: "Adds mana to Life Tap. The guide's order takes two points, at 36 and 41.",
  },
  siphonLife: {
    key: "siphonLife",
    name: "Siphon Life",
    spellId: 18265,
    tree: "affliction",
    row: 4,
    column: 1,
    maxRank: 1,
    rankOneText: "Transfers 11 health from the target to the caster every 3 sec. Lasts 30 sec.",
    effects: [],
    value: 2,
    why: "Steals health from the target over 30 seconds. The guide says it is not very strong, so it comes late on purpose (level 37). It is needed for Wrack.",
    requiredLevel: 30,
  },
  soulSiphon: {
    key: "soulSiphon",
    name: "Soul Siphon",
    spellId: 17804,
    tree: "affliction",
    row: 4,
    column: 2,
    maxRank: 3,
    rankOneText:
      "Increases the damage done or health drained by your Drain Life, Drain Soul, and Wrack spells by 12% per each of your Corruption, Siphon Life, and Bane of Agony effects active on the target, up to a maximum increase of 36%.",
    effects: [],
    value: 4,
    why: "Drain Life, Drain Soul and Wrack do more damage for each Corruption, Siphon Life and Bane of Agony on the target. The guide lists it as a core talent: three points at 38 to 40.",
  },
  shadowMastery: {
    key: "shadowMastery",
    name: "Shadow Mastery",
    spellId: 18271,
    tree: "affliction",
    row: 5,
    column: 2,
    maxRank: 5,
    rankOneText: "Increases the damage dealt or life drained by your Shadow spells by 2%.",
    effects: [],
    value: 4,
    why: "Shadow spells deal more damage. The guide lists it as core: five points at 42 to 46.",
  },
  wrack: {
    key: "wrack",
    name: "Wrack",
    spellId: 1316697,
    tree: "affliction",
    row: 6,
    column: 1,
    maxRank: 1,
    rankOneText:
      "Tears the target apart from within for 6 sec, inflicting 60 Shadow damage every 1 sec. While channeling, your Siphon Life, Corruption, and Bane of Agony effects on the target deal their periodic damage 100% faster.",
    effects: [],
    value: 5,
    why: "The strongest talent of the Wrack build: a channeled Shadow spell. The guide takes it at 47, the first level with 30 points in Affliction and no Demonology points given up.",
    requiredLevel: 40,
    requires: "siphonLife",
  },
  malevolence: {
    key: "malevolence",
    name: "Malevolence",
    spellId: 1310949,
    tree: "affliction",
    row: 3,
    column: 0,
    maxRank: 5,
    rankOneText: "Increases the critical effect chance of your Shadow spells by 5%.",
    effects: [],
    value: 4,
    why: "Shadow spells crit more often. A core talent in the guide: five points at 48 to 52.",
  },
  felConcentration: {
    key: "felConcentration",
    name: "Fel Concentration",
    spellId: 17783,
    tree: "affliction",
    row: 2,
    column: 1,
    maxRank: 3,
    rankOneText:
      "Gives your Drain Life, Drain Mana, Drain Soul, and Wrack spells a 70% chance to not lose casting time when you take damage.",
    effects: [],
    value: 3,
    why: "Your drain spells and Wrack often keep their cast time when you take damage. The guide lists it as a flexible talent.",
  },
  nightfall: {
    key: "nightfall",
    name: "Nightfall",
    spellId: 18094,
    tree: "affliction",
    row: 3,
    column: 1,
    maxRank: 2,
    rankOneText:
      "Gives your Corruption, Drain Soul, Drain Life, and Wrack spells a 4% chance to cause you to enter a Shadow Trance after damaging the opponent. The Shadow Trance reduces the casting time of your next Shadow Bolt spell by 100%.",
    effects: [],
    value: 3,
    why: "Gives a chance that your next Shadow Bolt is instant (Shadow Trance). Flexible in the guide's list.",
    requiredLevel: 1,
  },
  improvedShadowBolt: {
    key: "improvedShadowBolt",
    name: "Improved Shadow Bolt",
    spellId: 17793,
    tree: "destruction",
    row: 0,
    column: 1,
    maxRank: 5,
    rankOneText:
      "Your Shadow Bolt critical strikes increase Shadow damage taken by the target from your attacks by 0% for 12 sec.",
    effects: [],
    value: 2,
    why: "The only Destruction talent in this build: three points at 58 to 60, after the Affliction talents are full. Not in the guide's core list.",
  },
};

/** A talent's icon and a one-line, plain-language summary for lists and cards. */
export const talentSummaries: Readonly<Record<string, TalentSummary>> = {
  improvedCorruption: {
    icon: "spell_shadow_abominationexplosion",
    summary: "Corruption casts faster and hits harder, so it can be instant.",
  },
  suppression: {
    icon: "spell_shadow_unsummonbuilding",
    summary: "Better chance to hit, and less threat from your attacks.",
  },
  unholyPower: { icon: "spell_shadow_shadowworddominate", summary: "Your demon pets deal more damage." },
  demonicEnergies: { icon: "spell_shadow_felmending", summary: "Heals your demon from your spell damage." },
  improvedDrains: {
    icon: "spell_shadow_haunting",
    summary: "More health and mana drained by Drain Life and Drain Mana.",
  },
  amplifyCurse: { icon: "spell_shadow_contagion", summary: "Your next curse or Bane of Agony hits harder." },
  improvedBaneOfAgony: { icon: "spell_shadow_curseofsargeras", summary: "Bane of Agony does more damage." },
  pandemic: {
    icon: "spell_shadow_unstableaffliction_2",
    summary: "Bigger critical strikes from your damage over time spells.",
  },
  improvedLifeTap: { icon: "spell_shadow_burningspirit", summary: "Adds mana to Life Tap." },
  siphonLife: { icon: "spell_shadow_requiem", summary: "Steals health from the target over time." },
  soulSiphon: {
    icon: "spell_shadow_lifedrain02",
    summary: "Drain spells and Wrack do more damage while your DoTs are on the target.",
  },
  shadowMastery: { icon: "spell_shadow_shadetruesight", summary: "Shadow spells deal more damage." },
  wrack: {
    icon: "ability_deathknight_hemorrhagicfever",
    summary: "A channeled Shadow spell that speeds up your DoTs.",
  },
  malevolence: { icon: "spell_shadow_focusedpower", summary: "More critical strikes from Shadow spells." },
  felConcentration: {
    icon: "spell_shadow_fingerofdeath",
    summary: "Drains and Wrack keep their cast when you take damage, often.",
  },
  nightfall: { icon: "spell_shadow_twilight", summary: "A chance for your next Shadow Bolt to be instant." },
  improvedShadowBolt: {
    icon: "spell_shadow_shadowbolt",
    summary: "A Destruction talent that adds Shadow damage taken by the target.",
  },
};

/** Talent filters are off: the Warlock talent list is short enough to read in full. */
export const talentFilters: readonly TalentFilter[] = [];
