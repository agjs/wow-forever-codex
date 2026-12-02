import type { EndgamePlan } from "@codex/guide-data";
import { WowLink } from "../../components/WowLink/index.ts";
import { perCharacter, useCharacterStored, useGuide, withCharacter } from "../../lib/character/index.ts";
import { isRecordOf } from "../../lib/storage/index.ts";
import { useWowheadRefresh } from "../../lib/wowhead/index.ts";
import { allGoals, countDone, currentPhase } from "./plan.utils.ts";

const isBoolean = (value: unknown): value is boolean => typeof value === "boolean";
/** Ticked goals of a class's checklists (the level 60 plan and its dungeon set), keyed by goal id. */
const ticksStore = perCharacter<Readonly<Record<string, boolean>>>("plan", {}, isRecordOf(isBoolean));

const ENDGAME_LEAD =
  "What to work on at level 60 to get ready for raids, in order. Tick a goal when it is done: your ticks are saved in this browser. The addon shows the same list and ticks gear, profession and quest goals by itself.";

interface PlanProps {
  /** Which checklist to show: the level 60 plan, or the class's dungeon set quest chain. */
  readonly source?: "endgame" | "tierSet";
}

function PlanPage({ source = "endgame" }: PlanProps) {
  const guide = useGuide();
  const [ticks, setTicks] = useCharacterStored(ticksStore);
  useWowheadRefresh();
  const plan = source === "tierSet" ? guide.tierSet?.plan : guide.endgamePlan;
  if (!plan) return null;
  const lead = source === "tierSet" ? guide.tierSet?.lead : ENDGAME_LEAD;
  const { phases, sources } = plan;
  const overall = countDone(allGoals(phases), ticks);
  const current = currentPhase(phases, ticks);

  return (
    <>
      <p className="lead">{lead}</p>
      <div className="card plan-total">
        <b>
          {overall.done} of {overall.total} goals done
        </b>
        <div className="progress">
          <i style={{ width: `${overall.total ? (100 * overall.done) / overall.total : 0}%` }} />
        </div>
      </div>
      <ol className="timeline">
        {phases.map((phase, index) => {
          const progress = countDone(phase.goals, ticks);
          const isDone = progress.done === progress.total;
          const isCurrent = phase === current;
          return (
            <li key={phase.key} className={`stop${isCurrent ? " current" : ""}${isDone ? " done" : ""}`}>
              <div className="dot">{index + 1}</div>
              <details open={isCurrent}>
                <summary>
                  <div className="t">
                    <b>{phase.title}</b>
                    <span>
                      {progress.done} of {progress.total} done
                    </span>
                  </div>
                  {isCurrent && <span className="now-pill">FOCUS NOW</span>}
                  <span className="chev">▶</span>
                </summary>
                <div className="plan-body">
                  <p className="muted">{phase.focus}</p>
                  {phase.goals.map((goal) => (
                    <label key={goal.id} className="donebox">
                      <input
                        type="checkbox"
                        checked={ticks[goal.id] === true}
                        onChange={(event) => setTicks({ ...ticks, [goal.id]: event.target.checked })}
                      />
                      <span>
                        <b>{goal.text}</b>
                        <br />
                        {goal.detail}
                        {goal.questId !== undefined && (
                          <>
                            {" "}
                            <WowLink path={`quest=${goal.questId}`} className="wh">
                              See the quest
                            </WowLink>
                          </>
                        )}
                        {goal.itemId !== undefined && (
                          <>
                            {" "}
                            <WowLink path={`item=${goal.itemId}`} className="wh">
                              See the item
                            </WowLink>
                          </>
                        )}
                      </span>
                    </label>
                  ))}
                </div>
              </details>
            </li>
          );
        })}
      </ol>
      <SourceLinks sources={sources} />
    </>
  );
}

function SourceLinks({ sources }: { readonly sources: EndgamePlan["sources"] }) {
  return (
    <p className="small muted">
      Sources:{" "}
      {sources.map((source, index) => (
        <span key={source.url}>
          {index > 0 && ", "}
          <a href={source.url} target="_blank" rel="noopener">
            {source.title}
          </a>
        </span>
      ))}
    </p>
  );
}

export const Plan = withCharacter(PlanPage);
