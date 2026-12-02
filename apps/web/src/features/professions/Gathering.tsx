import type { CraftingProfession, FarmingSpot, GatheringProfession } from "@codex/guide-data";
import { Fold } from "../../components/Fold/index.ts";
import { Rich } from "../../components/Rich/index.ts";
import { SourceList } from "../../components/SourceList/index.ts";
import { OriginTag } from "../../components/Tag/index.ts";
import { useCharacterStored } from "../../lib/character/index.ts";
import { levelTextIncludes } from "../../lib/level/index.ts";
import { SkillInput, TrainerRanks } from "./ProfessionParts.tsx";
import { skillStore } from "./professions.store.ts";

function SpotTable({ spots, level }: { readonly spots: readonly FarmingSpot[]; readonly level: number }) {
  return (
    <div className="tablewrap">
      <table className="mx farm">
        <thead>
          <tr>
            <th>Material</th>
            <th>Level</th>
            <th>Zone</th>
            <th>What to gather</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {spots.map((spot) => (
            <tr
              key={spot.material + spot.zone + spot.levels}
              className={levelTextIncludes(spot.levels, level) ? "now" : ""}
            >
              <td>
                <b>
                  <Rich text={spot.material} />
                </b>
              </td>
              <td className="c">{spot.levels}</td>
              <td>{spot.zone}</td>
              <td>
                <Rich text={spot.where} />
              </td>
              <td>
                <Rich text={spot.note} /> <OriginTag origin={spot.origin} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Where to gather a crafting profession's materials at your level, with the gathering skill's ranks. */
export function Gathering({
  profession,
  gathering,
  level,
}: {
  readonly profession: CraftingProfession;
  readonly gathering: GatheringProfession;
  readonly level: number;
}) {
  const [skill, setSkill] = useCharacterStored(skillStore(gathering.name));
  const fits = profession.farming.filter((spot) => levelTextIncludes(spot.levels, level));
  const rest = profession.farming.filter((spot) => !levelTextIncludes(spot.levels, level));
  return (
    <>
      <div className="ptop">
        <p className="lead">Your {gathering.name} skill decides which ranks you still need.</p>
        <SkillInput skill={skill} onChange={setSkill} />
      </div>
      <TrainerRanks ranks={gathering.ranks} skill={skill} title={`${gathering.name}: where to learn each rank`} />
      <p className="lead">
        Where to gather {profession.name.toLowerCase()} materials at your level ({level}). You can gather from a
        creature if your {gathering.name} skill is about 5 times its level.
      </p>
      {fits.length ? (
        <SpotTable spots={fits} level={level} />
      ) : (
        <p className="muted">No spot listed for exactly level {level}. See all spots below.</p>
      )}
      <Fold title="All farming spots, every level">
        <SpotTable spots={rest} level={level} />
      </Fold>
      <SourceList sources={profession.sources} />
    </>
  );
}
