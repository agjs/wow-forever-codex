local ns = loadAddon({
  "Core/Namespace.lua",
  "Core/Text.lua",
  "Features/Talents/Talents.selectors.lua",
  "Features/Rotation/Rotation.selectors.lua",
})
local Selectors = ns.module("Rotation.selectors")
local Text = ns.module("Core.Text")

local step = function(spell, unlock)
  local s = { spell = spell, icon = "x", spellId = 1, text = spell .. " text" }
  for k, v in pairs(unlock or {}) do
    s[k] = v
  end
  return s
end

local DATA = {
  talentOrder = { "ferocity", "lacerate" },
  rotation = {
    lists = {
      { key = "single", label = "1 target", steps = { step("Lacerate", { talent = "lacerate" }), step("Swipe", { level = 16, onlyBefore = "lacerate" }), step("Maul", { level = 10 }) } },
      { key = "cleave", label = "2 targets", steps = {} },
      { key = "aoe", label = "3+ targets", steps = { step("Swipe", { level = 16 }) } },
      { key = "cat", label = "Cat (questing)", steps = { step("Claw", { level = 20 }) }, notes = { "Questing alone." } },
    },
    prePull = { "Cast Mark of the Wild." },
    emergency = { { spell = "Barkskin", icon = "x", spellId = 2, text = "Less damage.", level = 44 } },
  },
}

describe("Rotation selectors", function()
  it("fades buttons you don't have yet, with the level they unlock", function()
    local text = Text.plain(rowsText(Selectors.rows({ level = 10 }, DATA, "single")))
    expect(text).toContain("1.  Lacerate  at level 11")
    expect(text).toContain("Barkskin  at level 44")
  end)

  it("drops a button once the talent that replaces it is taken", function()
    local text = Text.plain(rowsText(Selectors.rows({ level = 20 }, DATA, "single")))
    expect(text:find("Swipe", 1, true)).toBe(nil)
    expect(text).toContain("2.  Maul")
  end)

  it("switches lists and shows that list's notes under its label", function()
    local text = Text.plain(rowsText(Selectors.rows({ level = 30 }, DATA, "cat")))
    expect(text).toContain("Cat (questing)\nQuesting alone.")
    expect(text).toContain("1.  Claw")
  end)

  it("shows the guide's first list when the saved one is not in this class", function()
    local text = Text.plain(rowsText(Selectors.rows({ level = 10 }, DATA, "tankOnly")))
    expect(text).toContain("Lacerate")
    expect(text:find("Claw", 1, true)).toBe(nil)
  end)
end)
