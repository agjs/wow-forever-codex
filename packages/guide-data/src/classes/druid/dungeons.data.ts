// Forever Codex guide data. The website and the addon are both built from this package.
import type { DungeonNotes } from "../../dungeons/dungeons.types.ts";

/** Druid-only text for dungeons, layered on the shared guide: bear and spell names, and the druid's own tank advice. */
export const dungeonNotes: Readonly<Record<string, DungeonNotes>> = {
  rfc: {
    tank: {
      "Taragaman the Hungerer":
        "He hits hard, so use Enrage (a bear form ability that gives you rage) and Frenzied Regeneration (a bear healing ability) to survive bursts of damage.",
      Bazzalan:
        "Cure Poison, cast while you are not in bear form, removes it. He attacks fast, so keep using Growl and Maul in turn, and do not let him reach the second cultist group.",
    },
  },
  wc: { tank: { "Lord Cobrahn": "Cure Poison, cast while you are not in bear form, removes it." } },
  sfk: { dangers: ["Remove Curse can do this, but only while you are not in bear form."] },
  smgy: {
    route: { "2": "Stay in bear form while you do this." },
    tank: {
      "Interrogator Vishas":
        "Pull the Scarlet Crusade extra enemies out, and hold them with Swipe. Keep using Lacerate (a bear attack that causes bleeding damage over time) and Swipe to keep Vishas focused on you.",
      "Ironspine (rare)":
        "A druid can only remove curses in caster form (not bear form), so switch forms if you need to.",
    },
  },
  smc: {
    tank: {
      "High Inquisitor Whitemane":
        "A priest or paladin in the group needs to remove it, since druids cannot remove magic effects.",
    },
  },
  uld: {
    route: { "8": "Near low health he wakes the Vault Warders, so save Barkskin and Challenging Roar for that phase." },
  },
  zf: {
    route: {
      "7": "Use Swipe and Demoralizing Roar (which lowers the attack power of nearby enemies). Use Challenging Roar if the healer gets swarmed.",
    },
  },
  st: {
    tank: {
      "Jammal'an the Prophet": "Then use Growl, and hold him in a spot where the group can spread out.",
      "Hazzas and Morphaz": "Use Frenzied Regeneration if both hit the bear at the same time.",
    },
  },
  brd: {
    tank: {
      Theldren:
        "Use Frenzied Regeneration through Mortal Strike. If the tank dies, the group can wipe, so keep Barkskin ready for emergencies.",
      "General Angerforge":
        "Use Challenging Roar during the phase with extra enemies. Keep Sunder Armor (a spell that lowers the target's armor) stacked with Faerie Fire.",
      Magmus: "War Stomp hits everyone in melee range, so keep Demoralizing Roar up for the room.",
      "Emperor Dagran Thaurissan":
        "He stuns the tank and hits hard, so use Frenzied Regeneration and Barkskin in turns.",
    },
  },
  lbrs: {
    tank: {
      "Highlord Omokk": "Use Frenzied Regeneration while he is enraged, since the group will need heavy healing.",
      "War Master Voone": "He hits hard, so your defensive rotation is Barkskin and Frenzied Regeneration.",
    },
  },
  dme: {
    tank: {
      "Alzzin the Wildshaper": "The bear takes the most damage in Dire Wolf form, so use Frenzied Regeneration.",
    },
  },
  dmw: { tank: { "Illyanna Ravenoak": "Hibernate is a druid spell you can use on Ferra if needed." } },
  ubrs: {
    tank: {
      "Pyroguard Emberseer": "Fire Nova hits melee players, so keep the bear's health high with Frenzied Regeneration.",
      "General Drakkisath": "Use Barkskin through Conflagration.",
    },
  },
  dmn: { tank: { "Captain Kromcrush": "Mortal Cleave reduces healing on the target, so use Frenzied Regeneration." } },
  strat_live: {
    tank: {
      "Postmaster Malown": "A bear cannot remove fear.",
      "Timmy the Cruel": "Keep the tank healthy through his Enrage with Frenzied Regeneration and Barkskin.",
      Balnazzar: "A bear cannot remove Deep Sleep.",
    },
  },
  strat_undead: { tank: { "Baron Rivendare": "Use Frenzied Regeneration through Mortal Strike." } },
  scholo: {
    tank: {
      "Doctor Theolen Krastinov":
        "Use defensive cooldowns after he enrages at 50% health, and use Frenzied Regeneration.",
    },
  },
};
