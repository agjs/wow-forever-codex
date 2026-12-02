local ns = loadAddon({ "Core/Namespace.lua", "Core/Text.lua", "Features/Guides/Guides.selectors.lua" })
local Selectors = ns.module("Guides.selectors")
local Text = ns.module("Core.Text")

local guide = function(key, lo, hi)
  return {
    key = key,
    name = key,
    lo = lo,
    hi = hi,
    where = "Somewhere",
    note = "",
    route = { "Go left." },
    bosses = { { name = "Boss", tank = "Face him away.", abilities = { "Cleave" } } },
    dangers = { "Pats." },
  }
end
local DATA = {
  info = { role = "tank" },
  dungeonGuides = { guide("rfc", 13, 18), guide("st", 50, 56), guide("brd", 52, 60) },
  dungeonQuests = { { key = "st" } },
  dungeonNotes = {
    st = {
      route = { ["1"] = "Druid note on the route." },
      dangers = { "Druid danger." },
      tank = { Boss = "Druid tank note." },
    },
  },
}

local function rowsText(rows)
  local parts = {}
  local function walk(list)
    for _, row in ipairs(list) do
      if row.text then
        parts[#parts + 1] = row.text
      end
      if row.title then
        parts[#parts + 1] = row.title
      end
      if row.rows then
        walk(row.rows)
      end
    end
  end
  walk(rows)
  return table.concat(parts, "\n")
end

describe("Guides selectors", function()
  it("opens the saved dungeon, else the first for your level", function()
    expect(Selectors.pick(DATA.dungeonGuides, 50, nil).key).toBe("st")
    expect(Selectors.pick(DATA.dungeonGuides, 50, "brd").key).toBe("brd")
    expect(Selectors.pick(DATA.dungeonGuides, 40, nil).key).toBe("st")
  end)

  it("shows bosses, route and dangers, and links to the dungeon's quests", function()
    local rows = Selectors.rows({ level = 50 }, DATA, nil)
    local text = Text.plain(rowsText(rows))
    expect(text).toContain("1.  Boss")
    expect(text).toContain("1.  Go left.")
    expect(text).toContain("Pats.")
    expect(text).toContain("Open this dungeon's quests")
  end)

  it("shows tank advice under 'If you are the tank' for a tank", function()
    local text = Text.plain(rowsText(Selectors.rows({ level = 50 }, DATA, nil)))
    expect(text).toContain("If you are the tank")
    expect(text).toContain("Face him away.")
  end)

  it("hides tank advice for a class that is not a tank", function()
    local damage = { info = { role = "damage" }, dungeonGuides = DATA.dungeonGuides, dungeonQuests = DATA.dungeonQuests }
    local text = Text.plain(rowsText(Selectors.rows({ level = 50 }, damage, nil)))
    expect(text:find("If you are the tank", 1, true)).toBe(nil)
    expect(text:find("Face him away.", 1, true)).toBe(nil)
    expect(text).toContain("Boss")
    expect(text).toContain("Go left.")
  end)

  it("adds the class's notes to the route, dangers and tank advice", function()
    local text = Text.plain(rowsText(Selectors.rows({ level = 50 }, DATA, nil)))
    expect(text).toContain("Go left. Druid note on the route.")
    expect(text).toContain("Druid danger.")
    expect(text).toContain("Face him away. Druid tank note.")
  end)

  it("keeps the class's notes out of a class without them", function()
    local other = { info = { role = "tank" }, dungeonGuides = DATA.dungeonGuides, dungeonQuests = DATA.dungeonQuests }
    local text = Text.plain(rowsText(Selectors.rows({ level = 50 }, other, nil)))
    expect(text:find("Druid", 1, true)).toBe(nil)
  end)
end)
