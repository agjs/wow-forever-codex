import { type ClassGuide, classGuides } from "@codex/guide-data";

const { druid } = classGuides;

/**
 * A second, minimal class built from the druid guide: other names and trees, and none of the optional
 * pages (Level 60 plan, dungeon set, PvP, dual spec, defense). Proves the site works for a class that
 * is not the druid. Tests only; the real site has no fake class.
 */
export function fakeGuide(overrides: Partial<ClassGuide> = {}): ClassGuide {
  const {
    endgamePlan: _endgamePlan,
    tierSet: _tierSet,
    defensePlan: _defensePlan,
    pvp: _pvp,
    pvpLinks: _pvpLinks,
    secondSpec: _secondSpec,
    ...shared
  } = druid;
  return {
    ...shared,
    className: "Fakeclass",
    specName: "Fake spec",
    talentTreeNames: { alpha: "Alpha", beta: "Beta", gamma: "Gamma" },
    talentTreeBackgrounds: { alpha: 1, beta: 2, gamma: 3 },
    talentTree: {
      alpha: druid.talentTree.balance ?? [],
      beta: druid.talentTree.feral ?? [],
      gamma: druid.talentTree.restoration ?? [],
    },
    ...overrides,
  };
}
