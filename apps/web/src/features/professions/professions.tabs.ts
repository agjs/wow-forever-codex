import type { ClassGuide, CraftingProfession, GatheringProfession } from "@codex/guide-data";

/** The skill keys the original site saved under ("skill:lw"). Other professions save under their lowercase name. */
const SAVED_SKILL_KEYS: Readonly<Record<string, string>> = {
  leatherworking: "lw",
  skinning: "skin",
  cooking: "cook",
  fishing: "fish",
};

/** The key a profession's skill is saved under, for example "skill:lw" for Leatherworking. */
export const skillKeyOf = (name: string): string => {
  const lower = name.toLowerCase();
  return SAVED_SKILL_KEYS[lower] ?? lower;
};

/** The skill a profession starts at when nothing is saved yet. Leatherworking starts at 150; the rest at 1. */
export const startSkillOf = (name: string): number => (name.toLowerCase() === "leatherworking" ? 150 : 1);

export type TabView =
  | { readonly kind: "craft"; readonly profession: CraftingProfession }
  | { readonly kind: "gather"; readonly profession: CraftingProfession; readonly gathering: GatheringProfession }
  | { readonly kind: "cook" }
  | { readonly kind: "fish" }
  | { readonly kind: "gold" };

export interface ProfessionTab {
  readonly id: string;
  readonly label: string;
  readonly view: TabView;
}

/** The tabs of the professions page: each crafting profession (and its gathering spots), then the shared ones. */
export function professionTabs(guide: ClassGuide): ProfessionTab[] {
  const crafts = guide.crafting.flatMap((profession): ProfessionTab[] => {
    const craft: ProfessionTab = {
      id: skillKeyOf(profession.name),
      label: profession.name,
      view: { kind: "craft", profession },
    };
    const gathering = profession.gathering;
    if (!gathering) return [craft];
    return [
      craft,
      {
        id: `${skillKeyOf(profession.name)}-gather`,
        label: `${gathering.name} spots`,
        view: { kind: "gather", profession, gathering },
      },
    ];
  });
  return [
    ...crafts,
    { id: "cook", label: "Cooking", view: { kind: "cook" } },
    { id: "fish", label: "Fishing", view: { kind: "fish" } },
    ...(guide.gold ? [{ id: "gold", label: "Gold", view: { kind: "gold" } } as const] : []),
  ];
}
