local ns = loadAddon({
  "Core/Namespace.lua",
  "Core/Text.lua",
  "Features/Plan/Plan.selectors.lua",
})
local Selectors = ns.module("Plan.selectors")
local Text = ns.module("Core.Text")

local PHASES = {
  {
    key = "mount",
    title = "Epic mount",
    focus = "Do this first.",
    goals = {
      { id = "riding", text = "Buy Journeyman Riding", detail = "From the riding trainer." },
      { id = "skinning", text = "Raise Skinning to 300", detail = "Skin yetis.", skill = { name = "Skinning", rank = 300 } },
    },
  },
  {
    key = "dungeons",
    title = "Dungeons",
    focus = "Run these as a tank.",
    goals = { { id = "maul", text = "Unyielding Maul", detail = "Dire Maul North.", itemId = 18531 } },
  },
}

local function context(overrides)
  local ctx = {
    level = 60,
    isEquipped = function()
      return false
    end,
    skill = function()
      return { rank = 250, max = 300 }
    end,
  }
  for k, v in pairs(overrides or {}) do
    ctx[k] = v
  end
  return ctx
end

describe("Plan selectors", function()
  it("lets you tick a goal the game can't see, and shows your skill on the ones it can", function()
    local rows = flatRows(Selectors.rows(context(), PHASES, {}))
    local text = Text.plain(rowsText(rows))
    expect(text).toContain("0 of 3 goals done")
    expect(text).toContain("Raise Skinning to 300  250 / 300")
    local riding
    for _, r in ipairs(rows) do
      if r.text and r.text:find("Buy Journeyman Riding", 1, true) then
        riding = r
      end
    end
    expect(riding.action.type).toBe("toggle")
    expect(riding.action.id).toBe("riding")
  end)

  it("ticks gear you wear and skill you reached by itself", function()
    local ctx = context({
      isEquipped = function(id)
        return id == 18531
      end,
      skill = function()
        return { rank = 300, max = 300 }
      end,
    })
    expect(Selectors.status(ctx, PHASES[1].goals[2], {})).toBe("auto")
    expect(Selectors.status(ctx, PHASES[2].goals[1], {})).toBe("auto")
    expect(Text.plain(rowsText(Selectors.rows(ctx, PHASES, {})))).toContain("2 of 3 goals done")
  end)

  it("moves the focus to the next phase once a phase is finished", function()
    local ctx = context({
      skill = function()
        return { rank = 300, max = 300 }
      end,
    })
    local text = Text.plain(rowsText(Selectors.rows(ctx, PHASES, { riding = true })))
    expect(text).toContain("All done")
    expect(text).toContain("2. Dungeons  (focus now)  0/1")
    expect(text).toContain("Run these as a tank.")
  end)

  it("says the plan starts at 60 while you're still leveling", function()
    expect(Text.plain(rowsText(Selectors.rows(context({ level = 52 }), PHASES, nil)))).toContain("starts at level 60")
  end)
end)
