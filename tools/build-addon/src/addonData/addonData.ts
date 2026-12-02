/** Maps @codex/guide-data into the addon's data contract (see addonData.types.ts). Pure functions only. */
import type {
  ClassGuide,
  ClassKey,
  CraftingProfession,
  Dungeon,
  DungeonNotes,
  DungeonQuestList,
  ProfessionRank,
  Professions,
  QuestRef,
  RouteStep,
  Talent,
  TalentSummary,
  TrainerSpell,
  TrainerSpellInfo,
} from "@codex/guide-data";
import { type ChainStep, parseWhere, questStops } from "@codex/guide-data";
import { checkLayout } from "../layout/layout.ts";
import type {
  AddonChainStep,
  AddonClassInfo,
  AddonDataFile,
  AddonDataTarget,
  AddonDungeon,
  AddonDungeonNotes,
  AddonDungeonQuests,
  AddonPlace,
  AddonProfession,
  AddonQuest,
  AddonQuestTags,
  AddonRank,
  AddonRouteStep,
  AddonStop,
  AddonTalent,
  AddonTalentTree,
  AddonTrainerSpell,
} from "./addonData.types.ts";
import {
  toCheckpoints,
  toDungeonGuides,
  toEnchantBands,
  toGear,
  toMilestones,
  toRotation,
  toTalentIcons,
} from "./content.ts";

/** Quest log tag and color per dungeon. Dungeons without an entry fall back to their name in gold. */
export const DUNGEON_STYLE: Readonly<Record<string, readonly [short: string, color: string]>> = {
  alcaz: ["Alcaz", "8ab8f0"],
  zf: ["ZF", "e8c070"],
  mara: ["Mara", "9be070"],
  st: ["ST", "60d0c0"],
  brd: ["BRD", "ff8a50"],
  blackmaw: ["BMH", "c0a080"],
  lbrs: ["LBRS", "ff6a6a"],
  ubrs: ["UBRS", "ff4a8a"],
  dme: ["DM:E", "b090ff"],
  dmw: ["DM:W", "a080f0"],
  dmn: ["DM:N", "9070e0"],
  strat_live: ["Strat", "f0e060"],
  strat_undead: ["Strat UD", "d0c050"],
  scholo: ["Scholo", "70e0ff"],
};
const DEFAULT_COLOR = "f2c46d";

// ---------- dungeon quests ----------

/** "Kargath, Badlands (4, 47)" -> { place, zone, x, y }; anything inside the dungeon -> { place: "inside" }. */
export function toPlace(text: string): AddonPlace {
  const where = parseWhere(text);
  if (where.inside) return { place: "inside" };
  return { place: where.place, zone: where.zone, ...(where.x !== undefined ? { x: where.x, y: where.y } : {}) };
}

export function toChainStep(step: ChainStep): AddonChainStep {
  return { id: step.id, name: step.name, giver: step.giver, ...toPlace(step.where), task: step.task };
}

/** A dungeon's quests as pickup stops (see questStops in @codex/guide-data), in the addon's shape. */
export function toDungeonQuests(list: DungeonQuestList): AddonDungeonQuests {
  const stops: AddonStop[] = questStops(list).map(({ title, pickup, quests }) => ({
    title,
    ...(pickup.inside
      ? { inside: true }
      : { zone: pickup.zone, ...(pickup.x !== undefined ? { x: pickup.x, y: pickup.y } : {}), inside: false }),
    quests: quests.map(
      (q): AddonQuest => ({
        id: q.id,
        name: q.name,
        horde: q.faction === "horde",
        req: q.requiredLevel,
        giver: q.giver,
        ...(pickup.inside ? { where: q.where } : {}),
        ...(q.note ? { note: q.note } : {}),
        ...(q.chain?.length ? { chain: q.chain.map(toChainStep), pickup: toPlace(q.where) } : {}),
      }),
    ),
  }));
  const [short, color] = DUNGEON_STYLE[list.key] ?? [list.name, DEFAULT_COLOR];
  return { key: list.key, name: list.name, short, color, lo: list.levels.min, hi: list.levels.max, stops };
}

/** Every dungeon quest, then every earlier step of its chain, mapped to its dungeon. The quest itself wins. */
export function toQuestTags(
  lists: readonly DungeonQuestList[],
  chains: Readonly<Record<string, readonly QuestRef[]>> = {},
): AddonQuestTags {
  const tags: Record<string, readonly [string, boolean]> = {};
  for (const list of lists) for (const q of list.quests) tags[q.id] ??= [list.key, false];
  for (const list of lists)
    for (const q of list.quests)
      for (const step of q.chain ?? chains[String(q.id)] ?? []) tags[step.id] ??= [list.key, true];
  return tags;
}

// ---------- leveling ----------

const UNKNOWN_ICON = "inv_misc_questionmark";

export const toRoute = (route: readonly RouteStep[]): AddonRouteStep[] =>
  route.map((r) => ({
    lo: r.levels.min,
    hi: r.levels.max,
    zones: r.zones,
    hub: r.hub,
    ...(r.how ? { how: r.how } : {}),
  }));

/** "Replaces Bear Form: much more armor..." in a spell's text means the spell replaces Bear Form. */
const REPLACES = /^Replaces (.+?):/;

/** Old spell name -> the newer spell that replaces it, read from the trainer texts. */
export function replacedBy(info: Readonly<Record<string, TrainerSpellInfo>>): Readonly<Record<string, string>> {
  const out: Record<string, string> = {};
  for (const [name, entry] of Object.entries(info)) {
    const old = entry.text.match(REPLACES)?.[1];
    if (old) out[old] = name;
  }
  return out;
}

export const toTrainer = (
  spells: readonly TrainerSpell[],
  info: Readonly<Record<string, TrainerSpellInfo>>,
): AddonTrainerSpell[] => {
  const replaces = replacedBy(info);
  return spells.map(({ level, name, rank, spellId, cost, fromQuest }) => ({
    level,
    name,
    rank,
    spellId,
    cost,
    icon: info[name]?.icon ?? UNKNOWN_ICON,
    optional: info[name]?.category === "skip",
    quest: fromQuest,
    ...(replaces[name] ? { replacedBy: replaces[name] } : {}),
  }));
};

/** Talents with the website's plain-language summary where there is one, else the in-game rank 1 text. */
export const toTalentTrees = (names: Readonly<Record<string, string>>): AddonTalentTree[] =>
  Object.entries(names).map(([key, name]) => ({ key, name }));

export const toTalents = (
  talents: Readonly<Record<string, Talent>>,
  summaries: Readonly<Record<string, TalentSummary>> = {},
): Record<string, AddonTalent> =>
  Object.fromEntries(
    Object.entries(talents).map(([k, t]) => [
      k,
      { name: t.name, max: t.maxRank, summary: summaries[k]?.summary ?? t.rankOneText, tree: t.tree },
    ]),
  );

// ---------- professions ----------

type RankLike = Pick<ProfessionRank, "skill" | "cap" | "name" | "where" | "requirement">;

const rank = (r: RankLike): AddonRank => ({
  skill: r.skill,
  cap: r.cap,
  what: r.name,
  where: r.where,
  req: r.requirement,
});

/** A crafting profession (Leatherworking, Tailoring, ...) with its gathering profession (Skinning), if it has one. */
export function toCraftingProfession(p: CraftingProfession): AddonProfession {
  return {
    key: p.key,
    name: p.name,
    trainers: p.ranks.map(rank),
    steps: p.steps.map((s) => ({
      from: s.from,
      to: s.to,
      craft: s.craft,
      count: s.count,
      spellId: s.spellId,
      reagents: s.reagents.map((r) => ({ qty: r.quantity, name: r.name, itemId: r.itemId })),
      recipeFrom: s.recipeFrom,
      note: s.note,
    })),
    ...(p.gaps?.length ? { gaps: p.gaps.map((g) => ({ from: g.from, to: g.to, note: g.note })) } : {}),
    ...(p.gathering ? { gathering: { name: p.gathering.name, trainers: p.gathering.ranks.map(rank) } } : {}),
  };
}

/** The shared secondary professions every character can take. */
export function toSharedProfessions(p: Professions): { cooking: AddonProfession; fishing: AddonProfession } {
  return {
    cooking: {
      key: "cook",
      name: "Cooking",
      trainers: p.cooking.ranks.map(rank),
      steps: p.cooking.steps.map((s) => ({
        from: s.from,
        to: s.to,
        craft: s.craft,
        count: s.count,
        mats: s.materials,
        recipeFrom: s.recipeFrom,
      })),
    },
    fishing: {
      key: "fish",
      name: "Fishing",
      trainers: p.fishing.ranks.map(rank),
      steps: p.fishing.steps.map((s) => ({ from: s.from, to: s.to, zone: s.zone, catch: s.catch, note: s.note })),
    },
  };
}

// ---------- files ----------

/** Everything every character shares: dungeons, the shared leveling route, Cooking and Fishing. */
export interface SharedInput {
  readonly dungeons: readonly Dungeon[];
  readonly dungeonQuests: readonly DungeonQuestList[];
  readonly questChains: Readonly<Record<string, readonly QuestRef[]>>;
  /** The route steps every Horde character can use. A class with its own route overrides it. */
  readonly route: readonly RouteStep[];
  readonly professions: Professions;
}

const SHARED: AddonDataTarget = { kind: "shared" };

export function sharedDataFiles(input: SharedInput): AddonDataFile[] {
  const dungeons: AddonDungeon[] = input.dungeons.map((d) => ({
    key: d.key,
    name: d.name,
    lo: d.levels.min,
    hi: d.levels.max,
  }));
  const { cooking, fishing } = toSharedProfessions(input.professions);
  return [
    {
      path: "Shared/Dungeons.lua",
      target: SHARED,
      entries: {
        dungeonQuests: input.dungeonQuests.map(toDungeonQuests),
        questTags: toQuestTags(input.dungeonQuests, input.questChains),
        dungeons,
      },
    },
    { path: "Shared/DungeonGuides.lua", target: SHARED, entries: { dungeonGuides: toDungeonGuides(input.dungeons) } },
    { path: "Shared/Route.lua", target: SHARED, entries: { sharedRoute: toRoute(input.route) } },
    { path: "Shared/Professions.lua", target: SHARED, entries: { cooking, fishing } },
  ];
}

/**
 * Everything one class needs. Files for optional parts (the level 60 plan, the tier set) exist only when the guide
 * has them.
 */
export function classDataFiles(guide: ClassGuide): AddonDataFile[] {
  if (!/^[A-Z]+$/.test(guide.classToken))
    throw new Error(`Class token "${guide.classToken}" must be uppercase letters`);
  const target: AddonDataTarget = { kind: "class", classToken: guide.classToken };
  const dir = `Classes/${guide.classToken}`;
  const info: AddonClassInfo = {
    key: guide.key,
    className: guide.className,
    classToken: guide.classToken,
    specName: guide.specName,
    role: guide.role,
    icon: guide.icon,
    color: guide.color,
  };
  const files: AddonDataFile[] = [
    { path: `${dir}/Info.lua`, target, entries: { info } },
    {
      path: `${dir}/Dungeons.lua`,
      target,
      entries: { dungeonNotes: toDungeonNotes(guide.dungeonNotes) },
    },
    {
      path: `${dir}/Talents.lua`,
      target,
      entries: {
        talentTrees: toTalentTrees(guide.talentTreeNames),
        talentOrder: guide.talentOrder,
        talents: toTalents(guide.talents, guide.talentSummaries),
        talentIcons: toTalentIcons(guide.talentSummaries),
      },
    },
    {
      path: `${dir}/Trainer.lua`,
      target,
      entries: { trainer: toTrainer(guide.trainerSpells, guide.trainerSpellInfo) },
    },
    {
      path: `${dir}/Gear.lua`,
      target,
      entries: { gear: toGear(guide.gear), gearSlots: guide.gearSlots, enchants: toEnchantBands(guide.enchantPlan) },
    },
    {
      path: `${dir}/Rotation.lua`,
      target,
      entries: {
        rotation: toRotation({
          priorityListInfo: guide.priorityListInfo,
          priorityLists: guide.priorityLists,
          spells: guide.spells,
          emergencyButtons: guide.emergencyButtons,
          prePull: guide.rotation.prePull,
        }),
      },
    },
    {
      path: `${dir}/Leveling.lua`,
      target,
      entries: {
        route: guide.route ? toRoute(guide.route) : undefined,
        milestones: toMilestones(guide.milestones),
        checkpoints: toCheckpoints(guide.checkpoints),
      },
    },
    { path: `${dir}/Professions.lua`, target, entries: { crafting: guide.crafting.map(toCraftingProfession) } },
    {
      path: `${dir}/Plan.lua`,
      target,
      entries: {
        plan: guide.endgamePlan?.phases,
        defense: guide.defensePlan,
        tierSet: guide.tierSet ? { title: guide.tierSet.title, icon: guide.tierSet.icon } : undefined,
        tierSetPlan: guide.tierSet?.plan.phases,
      },
    },
  ];
  // a file whose entries are all missing (a class without a level 60 plan) is not generated at all
  return files.filter((f) => Object.values(f.entries).some((v) => v !== undefined));
}

/** The class's dungeon notes in the addon's shape (route notes keyed by step number). */
export const toDungeonNotes = (
  notes: Readonly<Record<string, DungeonNotes>> | undefined,
): Record<string, AddonDungeonNotes> | undefined => (notes && Object.keys(notes).length > 0 ? { ...notes } : undefined);

export interface AddonInput extends SharedInput {
  readonly classKeys: readonly ClassKey[];
  readonly classGuides: Readonly<Record<ClassKey, ClassGuide>>;
}

/** Every generated file: the shared data first, then each class in the order the class picker shows them. */
export function addonDataFiles(input: AddonInput): AddonDataFile[] {
  const files = [
    ...sharedDataFiles(input),
    ...input.classKeys.flatMap((key) => classDataFiles(input.classGuides[key])),
  ];
  checkLayout(files);
  return files;
}
