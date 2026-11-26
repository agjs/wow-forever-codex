import { endgamePlan } from "@btc/guide-data";
import { WowLink } from "../../components/WowLink/index.ts";
import { isRecordOf, storedValue, useStored } from "../../lib/storage/index.ts";
import { useWowheadRefresh } from "../../lib/wowhead/index.ts";
import { allGoals, countDone, currentPhase } from "./plan.utils.ts";

const isBoolean = (value: unknown): value is boolean => typeof value === "boolean";
/** Ticked goals of the level 60 plan, keyed by goal id. */
const ticksStore = storedValue<Readonly<Record<string, boolean>>>("plan", {}, isRecordOf(isBoolean));

export function Plan() {
  const [ticks, setTicks] = useStored(ticksStore);
  useWowheadRefresh();
  const { phases, sources } = endgamePlan;
  const overall = countDone(allGoals(phases), ticks);
  const current = currentPhase(phases, ticks);

  return (
    <>
      <div className="card plan-total">
        <b>
          {overall.done} of {overall.total} goals done
        </b>
        <div className="progress">
          <i style={{ width: `${(100 * overall.done) / overall.total}%` }} />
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
    </>
  );
}
