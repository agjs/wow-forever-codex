/**
 * Checks the generated Lua data before it is written: no two files share a path, no key is written twice in one
 * scope, and the shared data and a class's data never define the same key (the addon merges them into `ns.data`).
 * Also checks that the addon's TOC lists exactly the generated files, in order.
 */
import type { AddonDataFile } from "../addonData/addonData.types.ts";

/** The TOC line for a generated file, in the TOC's backslash form: "Data\Classes\DRUID\Talents.lua". */
export const tocLine = (file: AddonDataFile): string => `Data\\${file.path.split("/").join("\\")}`;

export function checkLayout(files: readonly AddonDataFile[]): void {
  const paths = new Set<string>();
  const shared = new Set<string>();
  const perClass = new Map<string, Set<string>>();
  for (const file of files) {
    if (paths.has(file.path)) throw new Error(`Two generated files are written to Data/${file.path}`);
    paths.add(file.path);
    const scope = file.target.kind === "shared" ? shared : (perClass.get(file.target.classToken) ?? new Set<string>());
    if (file.target.kind === "class") perClass.set(file.target.classToken, scope);
    for (const [key, value] of Object.entries(file.entries)) {
      if (value === undefined) continue;
      if (scope.has(key))
        throw new Error(`${file.path} writes "${key}", which another file in its scope already writes`);
      scope.add(key);
    }
  }
  for (const [token, keys] of perClass) {
    for (const key of keys) {
      if (shared.has(key)) throw new Error(`Class ${token} writes "${key}", which the shared data already defines`);
    }
  }
  const classes = [...perClass.keys()];
  for (const token of classes) {
    if (!paths.has(`Classes/${token}/Info.lua`))
      throw new Error(`Class ${token} has no Info.lua (its class name and icon)`);
  }
}

/** Fails when the TOC's Data lines are not exactly the generated files, in the same order. */
export function checkToc(toc: string, files: readonly AddonDataFile[], tocName: string): void {
  const listed = toc
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith("Data\\"));
  const expected = files.map(tocLine);
  if (listed.length === expected.length && listed.every((line, i) => line === expected[i])) return;
  const missing = expected.filter((line) => !listed.includes(line));
  const extra = listed.filter((line) => !expected.includes(line));
  const details = [
    missing.length > 0 ? `missing from the TOC: ${missing.join(", ")}` : "",
    extra.length > 0 ? `in the TOC but not generated: ${extra.join(", ")}` : "",
    missing.length === 0 && extra.length === 0 ? "same files, but in a different order" : "",
  ].filter(Boolean);
  throw new Error(`${tocName} does not list the generated Data files (${details.join("; ")}). Fix the Data lines.`);
}
