-- Store: saved settings in ForeverCodexDB. Account settings are shared by every character on the account; everything
-- else is kept per character (realm and name), so ticks, picked dungeons and open tabs never leak between characters.
local _, ns = ...
local Store = ns.module("Core.Store")

-- Shared by the whole account.
Store.ACCOUNT_DEFAULTS = {
  questTags = true, -- color dungeon quests in the quest log and tracker
  position = nil, -- { point, relativePoint, x, y }
  minimapAngle = nil, -- degrees around the minimap; nil = default spot
  minimapHidden = false,
}

-- Kept for each character.
Store.CHARACTER_DEFAULTS = {
  tab = "now",
  dungeon = nil, -- selected dungeon key; nil = pick the first one for your level
  guide = nil, -- selected dungeon guide key
  rotation = nil, -- selected priority list
  plan = nil, -- { [goalId] = true } goals of the level 60 plan you ticked yourself
}

local function fill(target, defaults)
  for k, v in pairs(defaults) do
    if target[k] == nil and v ~= nil then
      target[k] = v
    end
  end
  return target
end

local function isAccountKey(key)
  return Store.ACCOUNT_DEFAULTS[key] ~= nil
end

function Store.load()
  ForeverCodexDB = fill(ForeverCodexDB or {}, Store.ACCOUNT_DEFAULTS)
  ForeverCodexDB.characters = ForeverCodexDB.characters or {}
  Store.db = ForeverCodexDB
  Store.character = nil
  return Store.db
end

-- Switches to one character's saved settings. `key` is "Realm-Name". Settings are created on first use.
function Store.useCharacter(key)
  local saved = Store.db.characters[key] or {}
  Store.db.characters[key] = fill(saved, Store.CHARACTER_DEFAULTS)
  Store.character = Store.db.characters[key]
  return Store.character
end

function Store.get(key)
  if isAccountKey(key) then
    return Store.db and Store.db[key]
  end
  return Store.character and Store.character[key]
end

function Store.set(key, value)
  if isAccountKey(key) then
    if Store.db then
      Store.db[key] = value
    end
  elseif Store.character then
    Store.character[key] = value
  end
end
