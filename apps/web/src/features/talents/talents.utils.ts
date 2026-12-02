import type { ClassGuide, TalentEffect, TalentFilter, TalentNode } from "@codex/guide-data";
import { perGuide } from "../../lib/character/index.ts";
import { MIN_LEVEL, ranksAfter, TALENT_POINTS_AT_60, talentPointsAt } from "../../lib/level/index.ts";

const POINTS_PER_ROW = 5;

/** A talent node with the key of its tree. */
export type TreeNode = TalentNode & { readonly tree: string };

/** Tree keys in display order. */
export const treeKeys = (guide: ClassGuide): string[] => Object.keys(guide.talentTreeNames);

export const allNodes = perGuide((guide): readonly TreeNode[] =>
  treeKeys(guide).flatMap((tree) => (guide.talentTree[tree] ?? []).map((node) => ({ ...node, tree }))),
);

const nodeMap = perGuide((guide) => new Map(allNodes(guide).map((node) => [node.key, node] as const)));
export const nodeByKey = (guide: ClassGuide, key: string): TreeNode | undefined => nodeMap(guide).get(key);

/** Ranks per talent after the points the character has at a level. */
export const tankRanksAt = (guide: ClassGuide, level: number): Readonly<Record<string, number>> =>
  ranksAfter(guide.talentOrder, talentPointsAt(level));

/** Ranks per talent at level 60, from the whole talent order. */
export const finalRanks = perGuide((guide) => ranksAfter(guide.talentOrder, TALENT_POINTS_AT_60));

/** Points spent per tree at level 60, in display order: "9 Balance, 32 Feral Combat, 10 Restoration". */
export const pointsPerTree = (guide: ClassGuide): string => {
  const ranks = finalRanks(guide);
  return treeKeys(guide)
    .map((tree) => {
      const spent = (guide.talentTree[tree] ?? []).reduce((total, node) => total + (ranks[node.key] ?? 0), 0);
      return `${spent} ${guide.talentTreeNames[tree] ?? tree}`;
    })
    .join(", ");
};

export const matchesFilter = (filter: TalentFilter, effect: TalentEffect): boolean =>
  filter.spells.includes(effect.spell) || (filter.stats ?? []).includes(effect.stat);

/** The filter chips a talent improves. */
export const improves = (guide: ClassGuide, key: string): string[] => {
  const effects = guide.talents[key]?.effects ?? [];
  return guide.talentFilters
    .filter((filter) => effects.some((effect) => matchesFilter(filter, effect)))
    .map((filter) => filter.label);
};

/** Every rule a spend order breaks: row gates, max ranks, level requirements, prerequisites. */
export function orderProblems(guide: ClassGuide, order: readonly string[] = guide.talentOrder): string[] {
  const problems: string[] = [];
  const spent = new Map<string, number>();
  const ranks = new Map<string, number>();
  order.forEach((key, index) => {
    const level = index + MIN_LEVEL;
    const node = nodeByKey(guide, key);
    if (!node) {
      problems.push(`level ${level}: unknown talent ${key}`);
      return;
    }
    const required = guide.talents[key]?.requiredLevel;
    const spentHere = spent.get(node.tree) ?? 0;
    if (spentHere < node.row * POINTS_PER_ROW) problems.push(`level ${level} ${node.name}: row locked`);
    if ((ranks.get(key) ?? 0) >= node.maxRank) problems.push(`level ${level} ${node.name}: too many ranks`);
    if (required !== undefined && level < required)
      problems.push(`level ${level} ${node.name}: needs level ${required}`);
    if (node.requires) {
      const prerequisite = nodeByKey(guide, node.requires);
      if (!prerequisite || (ranks.get(node.requires) ?? 0) < prerequisite.maxRank)
        problems.push(`level ${level} ${node.name}: prerequisite missing`);
    }
    ranks.set(key, (ranks.get(key) ?? 0) + 1);
    spent.set(node.tree, spentHere + 1);
  });
  if (order.length !== TALENT_POINTS_AT_60) problems.push(`${order.length} points instead of ${TALENT_POINTS_AT_60}`);
  return problems;
}
