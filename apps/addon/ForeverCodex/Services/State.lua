-- State: cached reads of the character, invalidated by the game event that changes them.
-- Each change emits a topic ("player", "quests", "spells", "skills", "bags") that the UI listens to.
local _, ns = ...
local State = ns.module("Services.State")
local Api = ns.module("Services.Api")
local Events = ns.module("Core.Events")
local Scheduler = ns.module("Core.Scheduler")

local cache = { quests = {}, spells = {}, items = {}, equipped = {}, icons = {} }

local TOPICS = {
  player = { "PLAYER_LOGIN", "PLAYER_LEVEL_UP", "ZONE_CHANGED_NEW_AREA", "PLAYER_MONEY" },
  quests = { "QUEST_LOG_UPDATE", "QUEST_TURNED_IN", "QUEST_ACCEPTED" },
  spells = { "LEARNED_SPELL_IN_SKILL_LINE", "SPELLS_CHANGED" },
  skills = { "SKILL_LINES_CHANGED", "CHAT_MSG_SKILL" },
  bags = { "BAG_UPDATE_DELAYED" },
  gear = { "PLAYER_EQUIPMENT_CHANGED" },
}

local RESET = {
  player = function()
    cache.level, cache.zone = nil, nil
    cache.className, cache.classToken = nil, nil
  end,
  quests = function()
    cache.quests = {}
  end,
  spells = function()
    cache.spells = {}
    cache.spellRanks = nil
  end,
  skills = function()
    cache.skills = nil
  end,
  bags = function()
    cache.items = {}
  end,
  gear = function()
    cache.equipped = {}
  end,
}

function State.init()
  for topic, events in pairs(TOPICS) do
    for _, event in ipairs(events) do
      Events.on(event, function()
        RESET[topic]()
        -- events come in bursts (looting, quest log updates); tell listeners once
        Scheduler.debounce("state:" .. topic, 0.15, function()
          Events.emit(topic)
        end)
      end)
    end
  end
end

-- ---------- cached reads ----------

local function questStatus(id)
  local v = cache.quests[id]
  if v == nil then
    v = Api.questStatus(id)
    cache.quests[id] = v
  end
  return v
end

local function isSpellKnown(id)
  local v = cache.spells[id]
  if v == nil then
    v = Api.isSpellKnown(id)
    cache.spells[id] = v
  end
  return v
end

-- Highest rank of a spell you know, by name (nil if you don't know it).
local function spellRank(name)
  if not cache.spellRanks then
    cache.spellRanks = Api.spellRanks()
  end
  return cache.spellRanks[name]
end

local function skill(name)
  if not cache.skills then
    cache.skills = Api.skills()
  end
  return cache.skills[name]
end

local function itemCount(id)
  local v = cache.items[id]
  if v == nil then
    v = Api.itemCount(id)
    cache.items[id] = v
  end
  return v
end

local function isEquipped(id)
  local v = cache.equipped[id]
  if v == nil then
    v = Api.isEquipped(id)
    cache.equipped[id] = v
  end
  return v
end

-- Item icons never change, so they're cached for the session (nil until the client knows the item).
local function itemIcon(id)
  local v = cache.icons[id]
  if v == nil then
    v = Api.itemIcon(id)
    cache.icons[id] = v
  end
  return v
end

-- The context every selector receives: plain values plus lookup functions. Tests build their own.
function State.context()
  if not cache.level then
    cache.level, cache.zone = Api.level(), Api.zone()
  end
  if not cache.classToken then
    cache.className, cache.classToken = Api.classInfo()
  end
  return {
    level = cache.level,
    zone = cache.zone,
    className = cache.className,
    classToken = cache.classToken,
    questStatus = questStatus,
    isSpellKnown = isSpellKnown,
    spellRank = spellRank,
    skill = skill,
    itemCount = itemCount,
    isEquipped = isEquipped,
    itemIcon = itemIcon,
  }
end
