import { useState } from "react";
import { HiddenNote } from "../../components/HiddenNote/index.ts";
import { Icon } from "../../components/Icon/index.ts";
import { useGuide, withCharacter } from "../../lib/character/index.ts";
import { MIN_LEVEL, TALENT_POINTS_AT_60, talentTakenAt, useLevel } from "../../lib/level/index.ts";
import { useWowheadRefresh } from "../../lib/wowhead/index.ts";
import { SecondSpec } from "./SecondSpec.tsx";
import { TalentDetail } from "./TalentDetail.tsx";
import { TalentTrees } from "./TalentTrees.tsx";
import { finalRanks, orderProblems, pointsPerTree, tankRanksAt } from "./talents.utils.ts";

function TreeKey() {
  return (
    <div className="key" style={{ gridColumn: "1/-1" }}>
      <span>
        <i style={{ background: "var(--green)" }} />
        Some points spent
      </span>
      <span>
        <i style={{ background: "var(--gold)" }} />
        Fully learned
      </span>
      <span>
        <i className="ring" />
        Gold outline: you'll take it later
      </span>
      <span>Glowing: the talent for your level</span>
      <span>Numbers: points now / max ranks</span>
    </div>
  );
}

/** The talent page: trees, the talent for your level, the full order and the dual spec. */
function TalentsPage() {
  const guide = useGuide();
  const [level] = useLevel();
  const [filter, setFilter] = useState<string | undefined>();
  const [selected, setSelected] = useState<string | undefined>();
  useWowheadRefresh();

  const ranks = tankRanksAt(guide, level);
  const next = talentTakenAt(guide.talentOrder, level);
  const detailKey = selected ?? next ?? guide.talentOrder[0] ?? "";
  const activeFilter = guide.talentFilters.find((f) => f.label === filter);
  const isDimmed = (key: string) =>
    activeFilter !== undefined &&
    !(guide.talents[key]?.effects ?? []).some(
      (e) => activeFilter.spells.includes(e.spell) || (activeFilter.stats ?? []).includes(e.stat),
    );
  const hiddenLevels = Math.min(TALENT_POINTS_AT_60, level - MIN_LEVEL);
  const problems = orderProblems(guide);

  return (
    <>
      <p className="lead">
        At 60: <b>{pointsPerTree(guide)}</b>. Click a talent to read it.
      </p>
      {guide.talentFilters.length > 0 && (
        <div className="chips">
          <span className="small muted" style={{ alignSelf: "center" }}>
            Show talents that improve:
          </span>
          {guide.talentFilters.map((f) => (
            <button
              key={f.label}
              type="button"
              className={`chip${filter === f.label ? " on" : ""}`}
              aria-pressed={filter === f.label}
              onClick={() => setFilter(filter === f.label ? undefined : f.label)}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}
      <div className="talent-layout">
        <TalentTrees
          ranks={ranks}
          planned={finalRanks(guide)}
          next={next}
          selected={selected}
          isDimmed={isDimmed}
          onSelect={setSelected}
        >
          <TreeKey />
        </TalentTrees>
        <TalentDetail talentKey={detailKey} rank={ranks[detailKey] ?? 0} />
      </div>

      <h3>Which talent to take at each level</h3>
      <div className="order">
        <HiddenNote count={hiddenLevels} what="levels are" />
        {guide.talentOrder.map((key, index) => {
          const at = index + MIN_LEVEL;
          if (at < level) return null;
          const rank = guide.talentOrder.slice(0, index + 1).filter((k) => k === key).length;
          const summary = guide.talentSummaries[key];
          return (
            <div key={at} className={`ostep${at === level ? " now" : ""}`}>
              <span className="l">{at}</span>
              {summary && <Icon name={summary.icon} className="ico sm" />}
              <div>
                {guide.talents[key]?.name ?? key}
                <br />
                <small>
                  {rank}/{guide.talents[key]?.maxRank}
                </small>
              </div>
            </div>
          );
        })}
      </div>
      <p className="small muted">
        {problems.length
          ? `⚠ ${problems.join(" · ")}`
          : "✓ Checked: 51 points, every row unlocked in time, level requirements and prerequisites met."}
      </p>

      {guide.secondSpec && (
        <>
          <h3>Second spec (dual spec)</h3>
          <SecondSpec level={level} secondSpec={guide.secondSpec} />
        </>
      )}
    </>
  );
}

export const Talents = withCharacter(TalentsPage);
