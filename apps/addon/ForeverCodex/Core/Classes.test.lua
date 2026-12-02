local ns = loadAddon({ "Core/Namespace.lua", "Core/Classes.lua" })
local Classes = ns.module("Core.Classes")

describe("Classes", function()
  it("picks the entries of the token's class, or none for a class without a guide", function()
    local all = { WARLOCK = { talents = { "affliction" } } }
    expect(Classes.dataFor(all, "WARLOCK")).toEqual({ talents = { "affliction" } })
    expect(Classes.dataFor(all, "MAGE")).toEqual({})
    expect(Classes.dataFor(all, nil)).toEqual({})
  end)

  it("shows only the chosen class's entries through ns.data, next to the shared ones", function()
    ns.data.route = { "shared" }
    ns.classes.DRUID = { talents = { "feral" } }
    ns.classes.WARLOCK = { talents = { "affliction" } }

    Classes.select("WARLOCK")
    expect(ns.data.talents).toEqual({ "affliction" })
    expect(ns.data.route).toEqual({ "shared" })

    Classes.select("DRUID")
    expect(ns.data.talents).toEqual({ "feral" })

    Classes.select("MAGE")
    expect(ns.data.talents).toBe(nil)
    expect(ns.data.route).toEqual({ "shared" })
  end)
end)
