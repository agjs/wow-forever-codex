-- Integration: load the real TOC against the mocked client, then drive it like a player would.
package.path = "./tools/?.lua;" .. package.path
local Mock = require("wow-mock")

local game = {
  level = 50,
  classToken = "DRUID",
  name = "Tankner",
  known = {},
  quests = { [3380] = 2, [3446] = 1 },
  skills = {
    { name = "Leatherworking", rank = 190, maxRank = 225 },
    { name = "Cooking", rank = 300, maxRank = 300 },
  },
  bags = { [4304] = 30 },
}
Mock.install(game)

local ns = Mock.loadToc("ForeverCodex/", "ForeverCodex")
local Text = ns.module("Core.Text")
local Tabs = ns.module("UI.Tabs")
local Store = ns.module("Core.Store")
local Classes = ns.module("Core.Classes")

local function plain()
  return Text.plain(ns.module("UI.Window").text())
end

local function tabIds()
  local ids = {}
  for _, tab in ipairs(Tabs.visible(ns.data)) do
    ids[#ids + 1] = tab.id
  end
  return table.concat(ids, ",")
end

local function login(name, token)
  game.name = name
  game.classToken = token
  Mock.fire("PLAYER_LOGIN")
end

describe("Addon integration", function()
  it("loads every file in TOC order and greets the player", function()
    Mock.fire("ADDON_LOADED", "ForeverCodex")
    expect(Mock.registry.printed[#Mock.registry.printed]).toContain("version " .. ns.version .. " loaded")
    expect(type(SlashCmdList.FOREVERCODEX)).toBe("function")
  end)

  it("sets up without errors (every event it listens to exists in the Forever client)", function()
    expect(#Mock.registry.errors).toBe(0)
  end)

  it("picks the logged-in character's class data at login", function()
    login("Tankner", "DRUID")
    expect(ns.data.info.classToken).toBe("DRUID")
    expect(ns.data.plan ~= nil).toBe(true)
    expect(Store.get("tab")).toBe("now")
  end)

  it("opens the Now tab with route, trainer and dungeons", function()
    SlashCmdList.FOREVERCODEX("now")
    local text = plain()
    expect(text).toContain("Level 50: what to do now")
    expect(text).toContain("Where to quest")
    expect(text).toContain("Druid trainer")
    expect(text).toContain("Sunken Temple")
  end)

  it("shows professions with materials from the bags", function()
    SlashCmdList.FOREVERCODEX("prof")
    local text = plain()
    expect(text).toContain("Leatherworking\n190 / 225")
    expect(text).toContain("Thick Leather  30 / 25 in bags")
    expect(text).toContain("Cooking\n300 / 300  maxed out")
  end)

  it("opens a dungeon by name with live quest status", function()
    SlashCmdList.FOREVERCODEX("sunken")
    local text = plain()
    expect(text).toContain("Sunken Temple")
    expect(text).toContain("The Sunken Temple  Horde  done")
    expect(text).toContain("Into the Depths  in your log")
  end)

  it("re-renders when quests change", function()
    game.quests[3446] = 2
    Mock.fire("QUEST_TURNED_IN")
    expect(plain()).toContain("Into the Depths  done")
  end)

  it("adds a minimap button that opens the window and can be hidden", function()
    local button = _G.ForeverCodexMinimapButton
    expect(button ~= nil).toBe(true)
    local window = _G.ForeverCodexFrame
    local wasShown = window._shown
    button._scripts.OnClick(button)
    expect(window._shown).toBe(not wasShown)
    SlashCmdList.FOREVERCODEX("minimap")
    expect(ForeverCodexDB.minimapHidden).toBe(true)
    SlashCmdList.FOREVERCODEX("minimap")
    expect(ForeverCodexDB.minimapHidden).toBe(false)
  end)

  it("opens every section without errors", function()
    for _, id in ipairs({ "now", "dungeons", "guides", "talents", "rotation", "gear", "professions" }) do
      SlashCmdList.FOREVERCODEX(id == "dungeons" and "quests" or (id == "professions" and "prof" or id))
      expect(#plain() > 0).toBe(true)
    end
    SlashCmdList.FOREVERCODEX("rotation")
    expect(plain()).toContain("Priority")
    SlashCmdList.FOREVERCODEX("gear")
    expect(plain()).toContain("Wear now")
  end)

  it("toggles quest log colors for the whole account", function()
    SlashCmdList.FOREVERCODEX("tags")
    expect(ForeverCodexDB.questTags).toBe(false)
    SlashCmdList.FOREVERCODEX("tags")
    expect(ForeverCodexDB.questTags).toBe(true)
  end)

  it("keeps the saved tab and dungeon per character, and the account settings shared", function()
    SlashCmdList.FOREVERCODEX("talents")
    expect(Store.get("tab")).toBe("talents")
    SlashCmdList.FOREVERCODEX("tags")
    login("Altchar", "DRUID")
    expect(Store.get("tab")).toBe("now")
    expect(ForeverCodexDB.questTags).toBe(false)
    login("Tankner", "DRUID")
    expect(Store.get("tab")).toBe("talents")
    SlashCmdList.FOREVERCODEX("tags")
  end)

  it("shows the shared tabs and a sentence for a class with no guide", function()
    login("Magey", "MAGE")
    expect(tabIds()).toBe("now,dungeons,guides,professions")
    SlashCmdList.FOREVERCODEX("now")
    expect(plain()).toContain("Forever Codex has no Mage guide yet.")
    expect(plain()).toContain("Sunken Temple")
    SlashCmdList.FOREVERCODEX("talents")
    expect(plain()).toContain("Forever Codex has no Mage guide yet.")
    SlashCmdList.FOREVERCODEX("prof")
    expect(plain()).toContain("Cooking")
    expect(plain():find("Leatherworking", 1, true)).toBe(nil)
    login("Tankner", "DRUID")
    expect(tabIds()).toBe("now,dungeons,guides,plan,tierSet,talents,rotation,gear,professions")
  end)

  it("shows a Warlock guide with its gear, level 60 plan and crafting, and no errors", function()
    login("Felly", "WARLOCK")
    expect(ns.data.info.classToken).toBe("WARLOCK")
    expect(tabIds()).toBe("now,dungeons,guides,plan,tierSet,talents,rotation,gear,professions")
    SlashCmdList.FOREVERCODEX("talents")
    expect(plain()).toContain("Talents")
    SlashCmdList.FOREVERCODEX("prof")
    expect(plain()).toContain("Cooking")
    expect(plain():find("Leatherworking", 1, true)).toBe(nil)
    expect(#Mock.registry.errors).toBe(0)
    login("Tankner", "DRUID")
    expect(ns.data.info.classToken).toBe("DRUID")
  end)

  it("hides the tabs a guide has no content for", function()
    local druid = ns.classes.DRUID
    local minimal = {}
    for key, value in pairs(druid) do
      minimal[key] = value
    end
    minimal.plan, minimal.defense, minimal.tierSet, minimal.tierSetPlan = nil, nil, nil, nil
    ns.classes.MINIMAL = minimal
    Classes.select("MINIMAL")
    expect(tabIds()).toBe("now,dungeons,guides,talents,rotation,gear,professions")
    ns.classes.MINIMAL = nil
    Classes.select("DRUID")
  end)

  it("remembers the character's own class name and key", function()
    local Api = ns.module("Services.Api")
    local className, token = Api.classInfo()
    expect(className).toBe("Druid")
    expect(token).toBe("DRUID")
    expect(Api.characterKey()).toBe("Forever Realm-Tankner")
  end)
end)
