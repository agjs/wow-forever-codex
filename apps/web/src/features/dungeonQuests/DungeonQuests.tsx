import {
  type DungeonQuest,
  type DungeonQuestList,
  dungeonQuests,
  parseWhere,
  type QuestStop,
  questStops,
  wayCommand,
} from "@codex/guide-data";
import { CopyButton } from "../../components/CopyButton/index.ts";
import { Rich } from "../../components/Rich/index.ts";
import { WowLink } from "../../components/WowLink/index.ts";
import { perCharacter, useCharacterStored, withCharacter } from "../../lib/character/index.ts";
import { formatRange, plural, useLevel } from "../../lib/level/index.ts";
import { isRecordOf, isString } from "../../lib/storage/index.ts";
import { useWowheadRefresh, wowheadUrl } from "../../lib/wowhead/index.ts";
import {
  isQuestStatus,
  nextStep,
  pickDungeon,
  progress,
  type QuestStatus,
  type QuestStatuses,
  questNext,
  STATUS_LABELS,
  statusOf,
  withStatus,
} from "./dungeonQuests.utils.ts";

const statusStore = perCharacter<QuestStatuses>("dqst", {}, isRecordOf(isQuestStatus));
const selectedStore = perCharacter<string | null>("dqsel", null, (v): v is string | null => v === null || isString(v));

const Giver = ({ quest }: { readonly quest: DungeonQuest }) =>
  quest.npcId ? <WowLink path={`npc=${quest.npcId}`}>{quest.giver}</WowLink> : quest.giver;

interface ChainStepsProps {
  readonly quest: DungeonQuest;
  readonly statuses: QuestStatuses;
  readonly onStepDone: (stepId: number, done: boolean) => void;
}

/** The quests to do first, in order, each with who gives it, where, what to do and a /way for the map arrow. */
function ChainSteps({ quest, statuses, onStepDone }: ChainStepsProps) {
  const next = questNext(quest, statuses);
  const steps = quest.chain ?? [];
  return (
    <div className="dqchain">
      <p className="dqmeta">
        {next.kind === "step" ? (
          <>
            This quest unlocks after {steps.length} earlier {plural(steps.length, "quest")}. You're on step {next.index}
            .
          </>
        ) : (
          <>Chain done. Now pick it up:</>
        )}
      </p>
      <ol className="dqsteps">
        {steps.map((step, index) => {
          const done = statusOf(statuses, step.id) === 2;
          const current = next.kind === "step" && next.index === index + 1;
          const pickup = parseWhere(step.where);
          const way = wayCommand(pickup);
          return (
            <li key={step.id} className={done ? "done" : current ? "now" : undefined}>
              <label className="dqstep-check">
                <input type="checkbox" checked={done} onChange={(event) => onStepDone(step.id, event.target.checked)} />
                <span className="sr-only">Done</span>
              </label>
              <div>
                <a href={wowheadUrl(`quest=${step.id}`)} target="_blank" rel="noopener">
                  {step.name}
                </a>
                <span className="small muted">
                  {" "}
                  from {step.npcId ? <WowLink path={`npc=${step.npcId}`}>{step.giver}</WowLink> : step.giver},{" "}
                  {pickup.inside ? step.where : pickup.place}
                  {!pickup.inside && pickup.x !== undefined && ` (${pickup.x}, ${pickup.y})`}
                </span>
                {!done && step.task && (
                  <span className="dqtask">
                    <Rich text={step.task} />
                  </span>
                )}
              </div>
              {!done && way && <CopyButton text={way} label="Copy /way" title="Needs the TomTom addon" />}
            </li>
          );
        })}
        <li className={next.kind === "pickup" ? "now" : undefined}>
          <span className="dqstep-final">★</span>
          <div>
            <b>{quest.name}</b>
            <span className="small muted">
              {" "}
              from <Giver quest={quest} />, {parseWhere(quest.where).inside ? quest.where : placeName(quest.where)}
            </span>
            {quest.note && (
              <span className="dqtask">
                <Rich text={quest.note} />
              </span>
            )}
          </div>
        </li>
      </ol>
    </div>
  );
}

const placeName = (where: string) => {
  const pickup = parseWhere(where);
  return pickup.inside ? where : pickup.x !== undefined ? `${pickup.place} (${pickup.x}, ${pickup.y})` : pickup.place;
};

interface QuestRowProps {
  readonly quest: DungeonQuest;
  readonly level: number;
  readonly status: QuestStatus;
  readonly statuses: QuestStatuses;
  readonly inside: boolean;
  readonly onStatus: (status: QuestStatus) => void;
  readonly onStepDone: (stepId: number, done: boolean) => void;
}

function QuestRow({ quest, level, status, statuses, inside, onStatus, onStepDone }: QuestRowProps) {
  return (
    <li className={`dqq s${status}`}>
      <div className="dqtop">
        <a className="dqn" href={wowheadUrl(`quest=${quest.id}`)} target="_blank" rel="noopener">
          {quest.name}
        </a>{" "}
        <span className="muted small">#{quest.id}</span>{" "}
        {quest.faction === "horde" && <span className="tag q">Horde</span>}
        {quest.requiredLevel > level && <span className="tag c"> level {quest.requiredLevel}</span>}
      </div>
      {quest.chain && status === 0 ? (
        <ChainSteps quest={quest} statuses={statuses} onStepDone={onStepDone} />
      ) : (
        <div className="dqmeta">
          Talk to <Giver quest={quest} />
          {inside && ` (${quest.where})`}.{quest.note && " "}
          <Rich text={quest.note} />
        </div>
      )}
      <div className="dqact">
        <fieldset className="seg3" aria-label={`Status of ${quest.name}`}>
          {STATUS_LABELS.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={status === value}
              data-v={value}
              className={status === value ? "on" : ""}
              onClick={() => onStatus(value)}
            >
              {label}
            </button>
          ))}
        </fieldset>
      </div>
    </li>
  );
}

function NextStepText({
  list,
  stops,
  statuses,
}: {
  readonly list: DungeonQuestList;
  readonly stops: readonly QuestStop[];
  readonly statuses: QuestStatuses;
}) {
  const next = nextStep(list, stops, statuses);
  if (next.kind === "finished") return <>All {next.total} quests done. Pick the next dungeon above.</>;
  if (next.kind === "run")
    return (
      <>
        You have everything you can pick up outside. Run {list.name} and finish the {next.inLog}{" "}
        {plural(next.inLog, "quest")} in your log.
      </>
    );
  return (
    <>
      Go to <b>{next.place}</b> and pick up{" "}
      {next.questNames.map((name, index) => (
        <span key={name}>
          {index > 0 && ", "}
          <b>{name}</b>
        </span>
      ))}
      .{next.moreStops > 0 && ` Then ${next.moreStops} more ${plural(next.moreStops, "stop")} below.`}
    </>
  );
}

/** Dungeon quests for Horde and both-faction quests, with your status for each (saved per class). */
function DungeonQuestsPage() {
  const [level] = useLevel();
  const [statuses, setStatuses] = useCharacterStored(statusStore);
  const [saved, setSaved] = useCharacterStored(selectedStore);
  const list = pickDungeon(dungeonQuests, level, statuses, saved);
  useWowheadRefresh();
  if (!list) return null;

  const stops = questStops(list);
  const [notPicked, inLog, done] = progress(list, statuses);
  const total = list.quests.length;
  const open = dungeonQuests.filter((d) => d.levels.max >= level);
  const outleveled = dungeonQuests.filter((d) => d.levels.max < level);
  const setStatus = (questId: number, status: QuestStatus) => setStatuses(withStatus(statuses, questId, status));

  const chip = (d: DungeonQuestList) => (
    <button
      key={d.key}
      type="button"
      className={`chip${d.key === list.key ? " on" : ""}${d.levels.max < level ? " past" : ""}`}
      aria-pressed={d.key === list.key}
      onClick={() => setSaved(d.key)}
    >
      {d.name}{" "}
      <small>
        {progress(d, statuses)[2]}/{d.quests.length}
      </small>
    </button>
  );

  return (
    <>
      <div className="chips dqchips">
        {open.map(chip)}
        {outleveled.length > 0 && (
          <details className="dqpast">
            <summary>Lower level</summary>
            {outleveled.map(chip)}
          </details>
        )}
      </div>
      <div className="card dqhead">
        <div className="dqh">
          <b>{list.name}</b>
          <span className="muted small">
            Levels {formatRange(list.levels)}
            {list.newInForever && " · new in Forever"} ·{" "}
            <a href={wowheadUrl(`guide/${list.guideId}`)} target="_blank" rel="noopener">
              Wowhead guide
            </a>
          </span>
        </div>
        <div className="dqbar">
          <i className="d" style={{ width: `${(done / total) * 100}%` }} />
          <i className="l" style={{ width: `${(inLog / total) * 100}%` }} />
        </div>
        <div className="dqcount">
          <span>
            <i className="dot d" />
            {done} done
          </span>
          <span>
            <i className="dot l" />
            {inLog} in your log
          </span>
          <span>
            <i className="dot n" />
            {notPicked} not picked up
          </span>
        </div>
        <div className="dqnext">
          <span className="label">Next step</span>
          <p>
            <NextStepText list={list} stops={stops} statuses={statuses} />
          </p>
        </div>
        <div className="dqsync">
          <span className="small muted">
            <b>In game:</b> the Forever Codex addon shows this same list with your real quest status, updating as you
            play. Type <code>/codex</code> to open it. <a href="#addon">How to install</a>
          </span>
        </div>
      </div>
      {stops.map((stop, index) => {
        const left = stop.quests.filter((q) => statusOf(statuses, q.id) === 0).length;
        const way = wayCommand(stop.pickup);
        return (
          <div key={stop.key} className={`dqstop${left ? "" : " clear"}`}>
            <div className="dqsh">
              <span className="num">{stop.pickup.inside ? "★" : index + 1}</span>
              <div>
                <b>{stop.title}</b>
                <small>
                  {stop.pickup.inside
                    ? "Picked up or dropped inside the dungeon."
                    : left
                      ? `${left} to pick up here`
                      : "Nothing left to pick up here"}
                </small>
              </div>
              {way && <CopyButton text={way} label="Copy /way" title="Needs the TomTom addon" />}
            </div>
            <ul className="dqql">
              {stop.quests.map((quest) => (
                <QuestRow
                  key={quest.id}
                  quest={quest}
                  level={level}
                  status={statusOf(statuses, quest.id)}
                  statuses={statuses}
                  inside={stop.pickup.inside}
                  onStatus={(status) => setStatus(quest.id, status)}
                  onStepDone={(stepId, isDone) => setStatus(stepId, isDone ? 2 : 0)}
                />
              ))}
            </ul>
          </div>
        );
      })}
      <p className="small muted psrc">
        "Copy /way" puts a map arrow on the spot if you use the TomTom addon. Quests come from Wowhead's Forever dungeon
        guides, with faction and level checked in the Wowhead Forever database. Class-only and Blacksmith-only quests
        are left out.
      </p>
    </>
  );
}

export const DungeonQuests = withCharacter(DungeonQuestsPage);
