ServerEvents.recipes((event) => {
    let {create} = event.recipes

    let recipes = [
        shapedRecipe("steampowered:alternator", [
            "BBEBB",
            "FFACD",
            "BBEBB"
        ], {
            A: "#forge:rods/cast_iron",
            B: "#forge:plates/cast_iron",
            C: "steampowered:cast_iron_cogwheel",
            D: "steampowered:cast_iron_large_cogwheel",
            E: "immersiveengineering:coil_lv",
            F: "immersiveengineering:wirecoil_copper"
        }),
        shapedRecipe("steampowered:bronze_flywheel", [
            " PPP ",
            "PRRRP",
            "PRHRP",
            "PRRRP",
            " PPP "
        ], {
            P: "#forge:plates/bronze",
            R: "#forge:rods/cast_iron",
            H: "#forge:ingots/bronze"
        }),
        shapedRecipe("steampowered:bronze_steam_engine", [
            "PPFPP",
            "FRRRS",
            "PPPPP"
        ], {
            P: "#forge:plates/bronze",
            R: "#forge:rods/cast_iron",
            F: "create:fluid_pipe",
            S: "create:shaft"
        }),
        shapedRecipe("steampowered:cast_iron_flywheel", [
            " PPP ",
            "PRRRP",
            "PRHRP",
            "PRRRP",
            " PPP "
        ], {
            P: "#forge:plates/cast_iron",
            R: "#forge:rods/cast_iron",
            H: "#forge:ingots/cast_iron"
        }),
        shapedRecipe("steampowered:cast_iron_steam_engine", [
            "PPFPP",
            "FRRRS",
            "PPPPP"
        ], {
            P: "#forge:plates/cast_iron",
            R: "#forge:rods/cast_iron",
            F: "create:fluid_pipe",
            S: "create:shaft"
        }),
        shapedRecipe("frostedresearch:mechanical_calculator", [
            "HHHHH",
            "APAIA",
            "BDCDB",
            "APAAA",
            "HHHHH"
        ], {
            A: "steampowered:cast_iron_cogwheel",
            B: "create:shaft",
            C: "create:andesite_casing",
            D: "create:precision_mechanism",
            H: "#forge:treated_wood",
            I: "minecraft:bell",
            P: "minecraft:piston"
        }),
        shapedRecipe("steampowered:steel_flywheel", [
            " PPP ",
            "PRRRP",
            "PRHRP",
            "PRRRP",
            " PPP "
        ], {
            P: "#forge:plates/steel",
            R: "#forge:rods/steel",
            H: "#forge:ingots/steel"
        }),
        shapedRecipe("steampowered:steel_steam_engine", [
            "PPFPP",
            "FRRRS",
            "PPPPP"
        ], {
            P: "#forge:plates/steel",
            R: "#forge:rods/steel",
            F: "create:fluid_pipe",
            S: "create:shaft"
        }),
        shapedRecipe("create:blaze_burner", [
            "BC CB",
            "BCDCB",
            "BAAAB"
        ], {
            A: "#forge:plates/cast_iron",
            B: "#forge:rods/cast_iron",
            C: "#forge:plates/constantan",
            D: "minecraft:lava_bucket",
        }),
        shapedRecipe("immersiveindustry:electrolyzer", [
            "FFEFF",
            "FBCBF",
            "FCBCF",
            "FFDFF"
        ], {
            B: "#forge:ingots/silver",
            C: "#forge:ingots/gold",
            D: "immersiveengineering:wirecoil_copper",
            E: "immersiveengineering:circuit_board",
            F: "immersiveengineering:slab_sheetmetal_steel"
        }),
        shapedRecipe(Item.of("2x create:crushing_wheel"), [
            " AAA ",
            "ABCBA",
            "ACBCA",
            "ABCBA",
            " AAA ",
        ], {
            A: "#forge:ingots/cast_iron",
            B: "#minecraft:planks",
            C: "#forge:stone"
        })
    ]
    // Research designs and trial permissions refer to these recipes by id.
    const researched = /^(steampowered:((bronze|cast_iron|steel)_(flywheel|steam_engine)|alternator)|create:(blaze_burner|crushing_wheel|rotation_speed_controller)|immersiveindustry:electrolyzer)$/
    const craft = (recipe) => {
        const created = create.mechanical_crafting(recipe)
        const item = String(Item.of(recipe.result).id)
        if (researched.test(item)) created.id("the_winter_rescue:mechanical_crafting/" + item.split(":")[1])
    }
    recipes.forEach((recipe) => {
        event.remove({output: recipe.result, type: "create:mechanical_crafting"});
        craft(recipe)
    })

    let workbench_recipes = [
        shapedRecipe("create:rotation_speed_controller", [
            " AEA ",
            "CDBDC",
            " AFA "
        ], {
            A: "#forge:plates/brass",
            B: "create:brass_casing",
            C: "create:shaft",
            D: "#the_winter_rescue:cogwheels",
            E: "create:electron_tube",
            F: "create:precision_mechanism"
        })
    ]
    workbench_recipes.forEach((recipe) => {
        event.remove({output: recipe.result, type: "minecraft:crafting_shaped"});
        craft(recipe)
    })
})
