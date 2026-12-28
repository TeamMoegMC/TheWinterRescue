/*
 *  For creating all standard minecraft:crafting_shapeless recipes
 */

ServerEvents.recipes((event) => {
    let {create, kubejs, minecraft} = event.recipes

    // Remove native/conditional same-output aliases, including sandy_tuyere2.
    event.remove({output: "charcoal_pit:sandy_tuyere"})

    let changeShapelessRecipes = [

    ]
    changeShapelessRecipes.forEach((recipe, index) => {
		if(!Array.isArray(recipe.ingredients)){
			recipe.ingredients=[recipe.ingredients];
		}
		event.remove({output: Item.of(recipe.result), type: 'minecraft:crafting_shapeless'});
        kubejs.shapeless(recipe.result, recipe.ingredients)
            .id(recipe.id?recipe.id:`the_winter_rescue:minecraft/crafting_shapeless/change/${index}`)
    })
    let addShapelessRecipes = [
		shapelessRecipe("minecraft:flint", "3x minecraft:gravel"),
        shapelessRecipe("9x charcoal_pit:straw", "minecraft:hay_block"),
        shapelessRecipe("immersiveengineering:crate", "immersiveengineering:reinforced_crate"),
        shapelessRecipe(Item.of("frostedheart:straw_briquette_red_mushroom",1,{"Damage": 4800}), ["kubejs:wet_straw_briquette", "minecraft:red_mushroom"]),
        shapelessRecipe(Item.of("frostedheart:straw_briquette_brown_mushroom",1,{"Damage": 4800}), ["kubejs:wet_straw_briquette", "minecraft:brown_mushroom"]),
        shapelessRecipe("frostedresearch:quill_and_ink", ["minecraft:feather", "minecraft:glass_bottle", "4x #twr:ink"]),
        shapelessRecipe("frostedresearch:rubbing_tool", ["2x frostedheart:generator_ash", "minecraft:paper", "frostedresearch:rubbing_pad"]),
        shapelessRecipe("2x stone_age:grass_lead", "3x charcoal_pit:straw" ),
        shapelessRecipe("2x frostedheart:packed_snow", ["2x minecraft:snowball", "2x minecraft:snow_block"]),
        shapelessRecipe("4x stone_age:leather_strip", "minecraft:leather"),
        shapelessRecipe("4x minecraft:clay_ball","minecraft:clay"),
        shapelessRecipe("4x frostedheart:peat","frostedheart:peat_block"),
        shapelessRecipe("4x frostedheart:kaolin","frostedheart:kaolin_block"),
        shapelessRecipe("4x frostedheart:bauxite","frostedheart:bauxite_block"),
        shapelessRecipe("frostedheart:constantan_wire", ["#forge:plates/constantan", "immersiveengineering:wirecutter"]),
        shapelessRecipe("2x frostedheart:charcoal_stick","kubejs:charcoal_briquette"),
        shapelessRecipe("2x frostedheart:coal_stick","kubejs:coal_briquette"),
        shapelessRecipe("stone_age:raw_hide","4x minecraft:rabbit_hide"),
        shapelessRecipe("stone_age:raw_hide","3x frostedheart:fox_hide"),
        shapelessRecipe("stone_age:raw_hide","2x frostedheart:wolf_hide"),
        shapelessRecipe("2x stone_age:raw_hide","1x frostedheart:polar_bear_hide"),
        shapelessRecipe("frostedheart:magnesite_block","9x frostedheart:raw_magnesite"),
        shapelessRecipe("frostedheart:quicklime_block","9x frostedheart:quicklime"),
        shapelessRecipe("frostedheart:magnesia_block","9x frostedheart:magnesia_dust"),
        shapelessRecipe("9x frostedheart:magnesia_dust","frostedheart:magnesia_block"),
        shapelessRecipe("9x frostedheart:quicklime","frostedheart:quicklime_block"),
        shapelessRecipe("9x frostedheart:raw_magnesite","frostedheart:magnesite_block"),
        shapelessRecipe("4x stone_age:bone_arrow_head",["#stone_age:bones","immersiveengineering:hammer"]),
        shapelessRecipe("16x caupona:vivid_charcoal",["#minecraft:coals","3x charcoal_pit:straw"]),
		shapelessRecipe("2x stone_age:fish_bone",["minecraft:bone","minecraft:flint"]),
		shapelessRecipe("2x stone_age:fish_bone",["minecraft:bone","immersiveengineering:wirecutter"]),
		// shapelessRecipe("3x immersiveengineering:fertilizer",["#frostedheart:potassium_rich", "#frostedheart:nitrogen_rich", "#frostedheart:phosphorous_rich"]),
		shapelessRecipe("6x frostedheart:basic_increasing_fertilizer",["3x #frostedheart:potassium_rich", "2x #frostedheart:phosphorous_rich", "#frostedheart:nitrogen_rich"]),
		shapelessRecipe("6x frostedheart:basic_accelerated_fertilizer",["#frostedheart:potassium_rich", "2x #frostedheart:phosphorous_rich", "3x #frostedheart:nitrogen_rich"]),
        shapelessRecipe("6x frostedheart:advanced_increasing_fertilizer",["3x #frostedheart:potassium_industrial", "2x #frostedheart:phosphorous_industrial", "#frostedheart:nitrogen_industrial"]),
        shapelessRecipe("6x frostedheart:advanced_accelerated_fertilizer",["#frostedheart:potassium_industrial", "2x #frostedheart:phosphorous_industrial", "3x #frostedheart:nitrogen_industrial"]),
		shapelessRecipe("6x minecraft:gunpowder",["#forge:dusts/sulfur", "minecraft:charcoal", "#forge:dusts/saltpeter", "3x minecraft:sugar"]),
		shapelessRecipe("2x immersiveengineering:wirecoil_copper_ins", ["2x immersiveengineering:wirecoil_copper", "frostedheart:vulcanized_rubber"]),
		shapelessRecipe("2x immersiveengineering:wirecoil_electrum_ins", ["2x immersiveengineering:wirecoil_electrum", "frostedheart:vulcanized_rubber"]),
		shapelessRecipe("6x supplementaries:soap", ["minecraft:water_bucket", "4x supplementaries:ash", "stone_age:fat"]),
		shapelessRecipe("2x create:encased_chain_drive", ["create:andesite_casing", "3x #twr:nuggets/structural"]),
		shapelessRecipe("2x minecraft:stone_bricks", ["frostedheart:mortar", "4x kubejs:cut_stone"]),
		shapelessRecipe("2x minecraft:stick", ["2x frostedheart:rotten_wood"]),
		shapelessRecipe("6x minecraft:iron_nugget", ["frostedheart:rusted_iron_ingot", "frostedheart:rust_remover"]),
		shapelessRecipe("6x create:copper_nugget", ["frostedheart:rusted_copper_ingot", "frostedheart:rust_remover"]),
		shapelessRecipe("6x minecraft:iron_nugget", ["frostedheart:iron_fence_remains", "frostedheart:rust_remover"]),
		shapelessRecipe("6x minecraft:iron_nugget", ["frostedheart:iron_parts", "frostedheart:rust_remover"]),
		shapelessRecipe("6x minecraft:iron_nugget", ["frostedheart:iron_truss_remains", "frostedheart:rust_remover"]),
		shapelessRecipe("6x minecraft:iron_nugget", ["frostedheart:iron_plating", "frostedheart:rust_remover"]),
		shapelessRecipe("6x minecraft:iron_nugget", ["frostedheart:insulator", "frostedheart:rust_remover"]),
		shapelessRecipe("6x create:copper_nugget", ["frostedheart:cable", "frostedheart:rust_remover"]),
		shapelessRecipe("6x create:copper_nugget", ["frostedheart:deflection_coil", "frostedheart:rust_remover"]),
		shapelessRecipe("6x create:copper_nugget", ["frostedheart:stator", "frostedheart:rust_remover"]),
		shapelessRecipe("kubejs:plant_fibre", "#minecraft:saplings"),
		shapelessRecipe("kubejs:plant_fibre", "minecraft:vine"),
		shapelessRecipe("create:basin", "minecraft:cauldron"),
		shapelessRecipe("charcoal_pit:sandy_tuyere", ["charcoal_pit:sandy_brick", "#forge:plates/bronze", "frostedheart:mortar"], "the_winter_rescue:research/sandy_tuyere"),
		shapelessRecipe("2x charcoal_pit:sandy_brick", ["frostedheart:mortar", "4x charcoal_pit:sandy_brick_item"]),
		shapelessRecipe("2x frostedheart:refractory_bricks", ["frostedheart:mortar", "4x frostedheart:refractory_brick"]),
		shapelessRecipe("2x frostedheart:high_refractory_bricks", ["frostedheart:mortar", "4x frostedheart:high_refractory_brick"]),
		shapelessRecipe("create:gearbox", "create:vertical_gearbox"),
		shapelessRecipe("create:vertical_gearbox", "create:gearbox"),
		shapelessRecipe('frostedheart:snow_sack_small', ["bundle", "snowball"]),
		shapelessRecipe('2x white_dye', 'frostedheart:kaolin_dust'),
		shapelessRecipe('immersiveengineering:lantern', 'lantern'),
		shapelessRecipe('lantern', 'immersiveengineering:lantern'),
		shapelessRecipe(Item.of('immersiveengineering:blueprint', '{blueprint:"components"}'), ['create:empty_schematic', 'immersiveengineering:circuit_board'], "twr:blueprint_components"),
		shapelessRecipe(Item.of('immersiveengineering:blueprint', '{blueprint:"molds"}'), ['create:empty_schematic', '#forge:plates/steel'], "twr:blueprint_molds"),
		shapelessRecipe(Item.of('immersiveengineering:blueprint', '{blueprint:"bullet"}'), ['create:empty_schematic', '#forge:plates/brass'], "twr:blueprint_bullet"),
		shapelessRecipe(Item.of('immersiveengineering:blueprint', '{blueprint:"bannerpatterns"}'), ['create:empty_schematic', '#minecraft:banners'], "twr:blueprint_bannerpatterns"),
        shapelessRecipe('slime_ball', ["#forge:dough", "#forge:dyes/lime"]),
        shapelessRecipe('4x snowball', "snow_block"),
        shapelessRecipe('frostedheart:metal_scaffolding', "frostedheart:metal_scaffolding_stairs"),
        shapelessRecipe('frostedheart:metal_scaffolding_stairs', "frostedheart:metal_scaffolding"),
        shapelessRecipe('frostedheart:wooden_scaffolding', "frostedheart:wooden_scaffolding_stairs"),
        shapelessRecipe('frostedheart:wooden_scaffolding_stairs', "frostedheart:wooden_scaffolding"),
        shapelessRecipe('frostedheart:timber_metal_scaffolding', "frostedheart:timber_metal_scaffolding_stairs"),
        shapelessRecipe('frostedheart:timber_metal_scaffolding_stairs', "frostedheart:timber_metal_scaffolding"),
        shapelessRecipe("2x frostedheart:timber_metal_scaffolding", ['frostedheart:metal_scaffolding', 'frostedheart:wooden_scaffolding']),
        shapelessRecipe("2x frostedheart:timber_metal_scaffolding_stairs", ['frostedheart:metal_scaffolding_stairs', 'frostedheart:wooden_scaffolding_stairs']),
        shapelessRecipe('2x stone_age:grass_lead', ["supplementaries:flax", "supplementaries:flax"]),
        shapelessRecipe("create:white_seat", [["white_wool", "immersiveengineering:hemp_fabric"], "#minecraft:wooden_slabs"]),
        shapelessRecipe("frostedheart:energy_core", ["7x #forge:storage_blocks/copper", "#forge:ingots/copper"], "the_winter_rescue:energy_core"),

    ]
    addShapelessRecipes.forEach((recipe, index) => {
		if(!Array.isArray(recipe.ingredients)){
			recipe.ingredients=[recipe.ingredients];
		}
        kubejs.shapeless(
            recipe.result,
            recipe.ingredients
        ).id(recipe.id?recipe.id:`the_winter_rescue:minecraft/crafting_shapeless/new/${index}`)
    })

    Ingredient.of("#forge:vertical_slabs")
        .getItemIds()
        .forEach((name, index) => {
            let i = Ingredient.of(name.replace("_vertical", ""))
            if (!i.isEmpty()) {
                addShapelessRecipes.push([name, [i]]);
                addShapelessRecipes.push([i, [name]]);
            } else {
                minecraft.stonecutting(2, name.replace("_vertical_slab", ""))
                    .id(`the_winter_rescue:minecraft/stonecutting/vertical_slab/${index}`)
            }
        })

    function makeLimedCoal(count, rep, materials) {
        for (let i = 1; i <= rep; i++) {
            let cr = ["frostedheart:quicklime"];
            for (let j = 0; j < i; j++) {
                materials.forEach((elm) => {
                    cr.push(elm)
                })
            }
            addShapelessRecipes.push([`kubejs:limed_coal`, (i * count), cr])
        }
    }

    makeLimedCoal(4, ["kubejs:coal_dust"]);

    create.splashing("kubejs:wet_coal_dust", [
        "kubejs:limed_coal"
    ])

    // 面团配方
    kubejs.shapeless("create:dough", ["#forge:flour/wheat", global.WATER_BUCKETS])
    .replaceIngredient('minecraft:water_bucket', 'minecraft:bucket')
    .replaceIngredient('frostedheart:ceramic_bucket', 'frostedheart:ceramic_bucket')

    kubejs.shapeless("2x frostedheart:raw_rye_bread", ["2x frostedheart:rye_flour", global.WATER_BUCKETS])
    .replaceIngredient('minecraft:water_bucket', 'minecraft:bucket')
    .replaceIngredient('frostedheart:ceramic_bucket', 'frostedheart:ceramic_bucket')

    kubejs.shapeless("3x kubejs:sawdust_rye_dough", ["2x frostedheart:rye_flour", "#forge:dusts/wood", global.WATER_BUCKETS])
    .replaceIngredient('minecraft:water_bucket', 'minecraft:bucket')
    .replaceIngredient('frostedheart:ceramic_bucket', 'frostedheart:ceramic_bucket')

    // 刀切割
    kubejs.shapeless("2x minecraft:bowl", ["#minecraft:planks", "#minecraft:planks", "#minecraft:swords"]).damageIngredient("#minecraft:swords", 1)
    kubejs.shapeless("frostedheart:wooden_cup", [["#minecraft:planks"], "#minecraft:swords"]).damageIngredient("#minecraft:swords", 1)
    kubejs.shapeless("4x minecraft:bowl", ["#minecraft:logs", "#minecraft:logs", "#minecraft:swords"]).damageIngredient("#minecraft:swords", 1)
    kubejs.shapeless("2x frostedheart:wooden_cup", [["#minecraft:logs"], "#minecraft:swords"]).damageIngredient("#minecraft:swords", 1)
    kubejs.shapeless("frostedresearch:charcoal", ["#forge:charcoal", "#minecraft:swords"]).damageIngredient("#minecraft:swords", 1)
})
