-- Plan selectors (pure): the level 60 plan as a checklist. A goal is done when you tick it, when you wear its
-- item, or when your profession has reached its skill. The first phase with a goal left is the one to focus on.
local _, ns = ...
local Selectors = ns.module("Plan.selectors")
local Text = ns.module("Core.Text")

local MAX_LEVEL = 60
local DONE_COLOR = { 0.38, 0.88, 0.44 }

-- "auto" when the game shows the goal is done, "ticked" when you ticked it, nil when it's still open.
function Selectors.status(ctx, goal, ticks)
  if goal.itemId and ctx.isEquipped(goal.itemId) then
    return "auto"
  end
  if goal.skill then
    local skill = ctx.skill(goal.skill.name)
    if skill and skill.rank >= goal.skill.rank then
      return "auto"
    end
  end
  return ticks[goal.id] and "ticked" or nil
end

local function countDone(ctx, goals, ticks)
  local done = 0
  for _, goal in ipairs(goals) do
    if Selectors.status(ctx, goal, ticks) then
      done = done + 1
    end
  end
  return done
end

local function goalRow(ctx, goal, ticks)
  local status = Selectors.status(ctx, goal, ticks)
  local right
  if goal.skill and not status then
    local skill = ctx.skill(goal.skill.name)
    right = Text.color("muted", (skill and skill.rank or 0) .. " / " .. goal.skill.rank)
  elseif status == "auto" then
    right = Text.color("green", goal.itemId and "equipped" or "reached")
  end
  return {
    kind = "line",
    text = (status and Text.ICONS.done or Text.ICONS.todo) .. " " .. Text.color(status and "muted" or "white", goal.text),
    hint = not status and goal.detail or nil,
    right = right,
    dim = status ~= nil,
    tooltip = goal.itemId and { item = goal.itemId } or nil,
    -- goals the game can see tick themselves; the rest are ticked by clicking
    action = status ~= "auto" and { type = "toggle", key = "plan", id = goal.id } or nil,
  }
end

function Selectors.rows(ctx, phases, ticks)
  ticks = ticks or {}
  local rows = {
    {
      kind = "title",
      text = "Level 60 plan",
      sub = "Getting ready for raids, in order. Click a goal to tick it. Gear and profession goals tick themselves.",
    },
  }
  if ctx.level < MAX_LEVEL then
    rows[#rows + 1] = { kind = "note", text = "This plan starts at level 60. Until then, follow the Now section." }
  end

  local total, done = 0, 0
  for _, phase in ipairs(phases) do
    total = total + #phase.goals
    done = done + countDone(ctx, phase.goals, ticks)
  end
  rows[#rows + 1] = {
    kind = "bar",
    text = Text.color("white", done .. " of " .. total .. " goals done"),
    max = total,
    segments = { { value = done, color = DONE_COLOR } },
  }

  local focused = false
  for i, phase in ipairs(phases) do
    local phaseDone = countDone(ctx, phase.goals, ticks)
    local finished = phaseDone == #phase.goals
    local focus = not finished and not focused
    focused = focused or focus
    local card = {}
    if focus then
      card[#card + 1] = { kind = "note", text = phase.focus }
    end
    -- finished phases fold down to their title, so the work left stays on screen
    if not finished then
      for _, goal in ipairs(phase.goals) do
        card[#card + 1] = goalRow(ctx, goal, ticks)
      end
    else
      card[#card + 1] = { kind = "line", text = Text.ICONS.done .. " " .. Text.color("green", "All done"), dim = true }
    end
    rows[#rows + 1] = {
      kind = "card",
      title = i .. ". " .. phase.title .. (focus and "  (focus now)" or "") .. "  " .. phaseDone .. "/" .. #phase.goals,
      rows = card,
    }
  end
  return rows
end
