local ns = loadAddon({ "Core/Namespace.lua", "Core/Store.lua" })
local Store = ns.module("Core.Store")

describe("Store", function()
  it("keeps account settings shared and character settings apart", function()
    ForeverCodexDB = nil
    Store.load()
    Store.useCharacter("Forever Realm-Tankner")
    Store.set("tab", "talents")
    Store.set("plan", { ["mount-riding"] = true })
    Store.set("questTags", false)

    Store.useCharacter("Forever Realm-Altchar")
    expect(Store.get("tab")).toBe("now")
    expect(Store.get("plan")).toBe(nil)
    expect(Store.get("questTags")).toBe(false)

    Store.useCharacter("Forever Realm-Tankner")
    expect(Store.get("tab")).toBe("talents")
    expect(Store.get("plan")).toEqual({ ["mount-riding"] = true })
  end)

  it("ignores character settings before a character is known", function()
    ForeverCodexDB = nil
    Store.load()
    Store.set("tab", "gear")
    expect(Store.get("tab")).toBe(nil)
    expect(Store.get("questTags")).toBe(true)
  end)
end)
