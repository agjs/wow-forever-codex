// Forever Codex guide data. The website and the addon are both built from this package.
import type { Source, TitledText } from "../common/index.ts";

export interface Talent {
  readonly key: string;
  readonly name: string;
  readonly spellId: number;
  /** Key of the talent tree it is in (see `talentTreeNames`). */
  readonly tree: string;
  readonly row: number;
  readonly column: number;
  readonly maxRank: number;
  readonly rankOneText: string;
  readonly maxRankText?: string;
  readonly effects: readonly TalentEffect[];
  /** How much the talent is worth to this guide's build, 0 to 5 stars. */
  readonly value: number;
  readonly why: string;
  readonly requiredLevel?: number;
  readonly requires?: string;
}

export interface TalentEffect {
  readonly spell: string;
  readonly stat: string;
  readonly value: number | string;
}

/** Tree key -> the tree's name in game. Key order is the order the trees are shown in. */
export type TalentTreeNames = Readonly<Record<string, string>>;

/** Tree key -> every talent in that tree. */
export type TalentTree = Readonly<Record<string, readonly TalentNode[]>>;

/** Tree key -> the number of Wowhead's background image for that tree. */
export type TalentTreeBackgrounds = Readonly<Record<string, number>>;

export interface TalentNode {
  readonly key: string;
  readonly name: string;
  readonly spellId: number;
  readonly row: number;
  readonly column: number;
  readonly icon: string;
  readonly maxRank: number;
  readonly descriptions: readonly string[];
  readonly requires?: string;
}

export interface SecondSpec {
  readonly dualSpecNotes: readonly string[];
  readonly builds: readonly SecondSpecBuild[];
  readonly dualSpecSources: readonly Source[];
}

export interface SecondSpecBuild {
  readonly key: string;
  /** Short name on the build picker. */
  readonly label: string;
  readonly title: string;
  readonly pointSplit: string;
  readonly why: string;
  readonly order: readonly string[];
  readonly notes: readonly string[];
  readonly rotation: readonly string[];
  readonly stats: string;
  /** Items to swap in for this build, for the slots where the main spec's gear is not the best choice. */
  readonly gear?: readonly SecondSpecGear[];
  /** One paragraph above the gear list: who it is for and what to do with the slots it leaves out. */
  readonly gearLead?: string;
  /** Extra advice for what the build is used for, shown in its own block under `tipsTitle`. */
  readonly tips?: readonly TitledText[];
  readonly tipsTitle?: string;
  readonly sources: readonly Source[];
}

/** One item of a second-spec gear list. */
export interface SecondSpecGear {
  /** One of the class's `gearSlots`. */
  readonly slot: string;
  readonly name: string;
  readonly itemId: number;
  readonly icon: string;
  readonly stats: string;
  /** Where the item comes from, as a full sentence. */
  readonly source: string;
}

/** A chip on the talent page: show the talents whose effects name one of these spells or stats. */
export interface TalentFilter {
  readonly label: string;
  readonly spells: readonly string[];
  readonly stats?: readonly string[];
}

/** A talent's icon and a one-line, plain-language summary for lists and cards. */
export interface TalentSummary {
  readonly icon: string;
  readonly summary: string;
}
