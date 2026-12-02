local ns = loadAddon({ "Core/Namespace.lua", "UI/Tabs.lua" })
local Tabs = ns.module("UI.Tabs")

local function tab(id, order, requires)
  return { id = id, label = id, icon = "x", order = order, requires = requires, build = function() return {} end }
end

describe("Tabs", function()
  Tabs.register(tab("now", 1))
  Tabs.register(tab("plan", 4, { "plan" }))
  Tabs.register(tab("talents", 10, { "info" }))

  it("shows a tab only when the data has everything it requires", function()
    local ids = {}
    for _, t in ipairs(Tabs.visible({ info = { className = "Druid" } })) do
      ids[#ids + 1] = t.id
    end
    expect(ids).toEqual({ "now", "talents" })
  end)

  it("hides a tab whose required list is empty", function()
    local ids = {}
    for _, t in ipairs(Tabs.visible({ info = { className = "Druid" }, plan = {} })) do
      ids[#ids + 1] = t.id
    end
    expect(ids).toEqual({ "now", "talents" })
  end)

  it("resolves a label or icon that the class names itself", function()
    local named = {
      id = "tierSet",
      order = 5,
      label = function(d)
        return d.title
      end,
      icon = function(d)
        return d.icon
      end,
    }
    expect(Tabs.label(named, { title = "Feralheart set" })).toBe("Feralheart set")
    expect(Tabs.icon(named, { icon = "inv_bracer_09" })).toBe("inv_bracer_09")
    expect(Tabs.label(tab("now", 1), {})).toBe("now")
  end)
end)
