-- Guides selectors (pure): the cheat sheet for a dungeon: bosses, the route, the dangers, and the tank's advice.
-- The shared guide holds what is true for anyone in the group. The class's notes (dungeonNotes) are added to it, and
-- tank advice is shown only when the class's role is "tank".
local _, ns = ...
local Selectors = ns.module("Guides.selectors")
local Text = ns.module("Core.Text")

-- Shared text and the class's note for the same place, joined with a space.
local function withNote(text, note)
  if note and note ~= "" then
    return text .. " " .. note
  end
  return text
end

-- The saved dungeon, else the first one for your level, else the first one you haven't outleveled.
function Selectors.pick(guides, level, saved)
  for _, g in ipairs(guides) do
    if g.key == saved then
      return g
    end
  end
  for _, g in ipairs(guides) do
    if level >= g.lo - 1 and level <= g.hi then
      return g
    end
  end
  for _, g in ipairs(guides) do
    if g.hi >= level then
      return g
    end
  end
  return guides[#guides]
end

local function hasQuests(dungeonQuests, key)
  for _, d in ipairs(dungeonQuests or {}) do
    if d.key == key then
      return true
    end
  end
  return false
end

-- The guide for one dungeon as this class sees it: route and dangers with the class's notes, and the tank advice
-- for a tank (boss name and text), or none.
function Selectors.classView(g, notes, role)
  notes = notes or {}
  local route = {}
  for i, line in ipairs(g.route) do
    route[#route + 1] = withNote(line, notes.route and notes.route[tostring(i)])
  end
  local dangers = {}
  for _, line in ipairs(g.dangers) do
    dangers[#dangers + 1] = line
  end
  for _, line in ipairs(notes.dangers or {}) do
    dangers[#dangers + 1] = line
  end
  local tank = {}
  if role == "tank" then
    for _, b in ipairs(g.bosses) do
      local text = withNote(b.tank or "", notes.tank and notes.tank[b.name])
      if text ~= "" then
        tank[#tank + 1] = { name = b.name, text = text }
      end
    end
  end
  return { route = route, dangers = dangers, tank = tank }
end

function Selectors.rows(ctx, data, saved)
  local g = Selectors.pick(data.dungeonGuides, ctx.level, saved)
  local fits = ctx.level >= g.lo - 1 and ctx.level <= g.hi
  local notes = data.dungeonNotes and data.dungeonNotes[g.key]
  local role = data.info and data.info.role
  local view = Selectors.classView(g, notes, role)
  local rows = {
    {
      kind = "pager",
      text = g.name,
      sub = "Levels " .. g.lo .. "-" .. g.hi .. (fits and Text.color("green", "  your level") or "") .. ". " .. g.where,
      prev = { type = "guide", delta = -1 },
      next = { type = "guide", delta = 1 },
    },
  }
  if g.note and g.note ~= "" then
    rows[#rows + 1] = { kind = "card", title = "In WoW: Forever", rows = { { kind = "line", text = g.note } } }
  end
  if hasQuests(data.dungeonQuests, g.key) then
    rows[#rows + 1] = {
      kind = "line",
      text = Text.color("gold", "Open this dungeon's quests") .. Text.color("muted", "  (pick them up before you go)"),
      action = { type = "openDungeon", key = g.key },
    }
    rows[#rows + 1] = { kind = "gap" }
  end

  if #g.bosses > 0 then
    local bosses = {}
    for i, b in ipairs(g.bosses) do
      if i > 1 then
        bosses[#bosses + 1] = { kind = "divider" }
      end
      bosses[#bosses + 1] = { kind = "heading", text = Text.color("gold", i .. ".  ") .. b.name }
      if #b.abilities > 0 then
        bosses[#bosses + 1] = { kind = "note", text = Text.color("muted", "Abilities: " .. table.concat(b.abilities, ", ") .. ".") }
      end
    end
    rows[#rows + 1] = { kind = "card", title = "Bosses", right = Text.color("muted", Text.plural(#g.bosses, "boss", "bosses")), rows = bosses }
  end

  if #view.tank > 0 then
    local tank = {}
    for i, b in ipairs(view.tank) do
      if i > 1 then
        tank[#tank + 1] = { kind = "divider" }
      end
      tank[#tank + 1] = { kind = "heading", text = Text.color("gold", b.name) }
      tank[#tank + 1] = { kind = "line", text = b.text }
    end
    rows[#rows + 1] = { kind = "card", title = "If you are the tank", rows = tank }
  end

  if #view.route > 0 then
    local route = {}
    for i, line in ipairs(view.route) do
      route[#route + 1] = { kind = "line", text = Text.color("gold", i .. ".  ") .. line }
    end
    rows[#rows + 1] = { kind = "card", title = "Route", rows = route }
  end

  if #view.dangers > 0 then
    local dangers = {}
    for _, line in ipairs(view.dangers) do
      dangers[#dangers + 1] = { kind = "line", text = Text.ICONS.warning .. " " .. line }
    end
    rows[#rows + 1] = { kind = "card", title = "Watch out", rows = dangers }
  end
  return rows, g.key
end
