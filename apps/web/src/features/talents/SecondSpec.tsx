import type { ClassGuide, SecondSpec as SecondSpecData } from "@codex/guide-data";
import { Fold } from "../../components/Fold/index.ts";
import { Icon } from "../../components/Icon/index.ts";
import { Rich } from "../../components/Rich/index.ts";
import { Segmented } from "../../components/Segmented/index.ts";
import { SourceList } from "../../components/SourceList/index.ts";
import { Notes, PlainList, Steps } from "../../components/TextLists/index.ts";
import { WowLink } from "../../components/WowLink/index.ts";
import { perCharacter, useCharacterStored, useGuide } from "../../lib/character/index.ts";
import { ranksAfter, TALENT_POINTS_AT_60, talentPointsAt } from "../../lib/level/index.ts";
import { isString } from "../../lib/storage/index.ts";
import { TalentTrees } from "./TalentTrees.tsx";
import { nodeByKey } from "./talents.utils.ts";

/** The build the visitor picked last. Defaults to the first build of the class. */
const specStore = perCharacter("spec2", "", isString);

const nameOf = (guide: ClassGuide, key: string): string => nodeByKey(guide, key)?.name ?? key;

/** The dual-spec build (second spec): its talents, spent the way they should be at your level. */
export function SecondSpec({ level, secondSpec }: { readonly level: number; readonly secondSpec: SecondSpecData }) {
  const guide = useGuide();
  const [saved, setSpec] = useCharacterStored(specStore);
  const build = secondSpec.builds.find((b) => b.key === saved) ?? secondSpec.builds[0];
  if (!build) return null;
  const points = talentPointsAt(level);
  const ranks = ranksAfter(build.order, points);
  const planned = ranksAfter(build.order, TALENT_POINTS_AT_60);
  const now = Object.entries(ranks).map(([key, rank]) => `${nameOf(guide, key)} ${rank}`);
  const later = Object.entries(planned)
    .filter(([key, rank]) => (ranks[key] ?? 0) < rank)
    .map(([key, rank]) => `${nameOf(guide, key)} ${ranks[key] ? `${ranks[key]}→${rank}` : rank}`);

  return (
    <>
      <PlainList items={secondSpec.dualSpecNotes} />
      <Segmented
        label="Second spec"
        options={secondSpec.builds.map((b) => [b.key, b.label] as const)}
        value={build.key}
        onChange={setSpec}
      />
      <div className="card">
        <div className="label">
          {build.title} · {build.pointSplit} at 60
        </div>
        <p style={{ margin: 0 }}>
          <Rich text={build.why} />
        </p>
      </div>
      <div className="card">
        <div className="label">
          Spend your {points} points (level {level}) like this
        </div>
        <p style={{ margin: 0 }}>{now.join(", ")}.</p>
        {later.length > 0 && (
          <p className="small muted" style={{ margin: "8px 0 0" }}>
            As you level: {later.join(", ")}.
          </p>
        )}
      </div>
      <TalentTrees ranks={ranks} planned={planned} />
      <Fold title="Talent notes">
        <PlainList items={build.notes} />
      </Fold>
      <Fold title="What to press">
        <Steps items={build.rotation} />
      </Fold>
      <Fold title="Stats to look for">
        <p>
          <Rich text={build.stats} />
        </p>
      </Fold>
      {build.tips && build.tips.length > 0 && (
        <Fold title={build.tipsTitle ?? "Tips"}>
          <Notes items={build.tips} />
        </Fold>
      )}
      {build.gear && build.gear.length > 0 && (
        <Fold title="Gear for this spec">
          {build.gearLead && (
            <p>
              <Rich text={build.gearLead} />
            </p>
          )}
          <div className="gtable">
            {build.gear.map((item) => (
              <div key={item.name} className="grow" style={{ gridTemplateColumns: "90px 1fr" }}>
                <div className="gs">{item.slot}</div>
                <div className="gnow">
                  <div className="gi">
                    <Icon name={item.icon} />
                    <div>
                      <span className="gn">
                        <WowLink path={`item=${item.itemId}`}>{item.name}</WowLink>
                      </span>
                      <small>
                        {item.stats} · <Rich text={item.source} />
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Fold>
      )}
      <SourceList sources={[...build.sources, ...secondSpec.dualSpecSources]} />
    </>
  );
}
