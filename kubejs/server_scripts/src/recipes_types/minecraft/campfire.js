ServerEvents.recipes((event) => {
    let {minecraft} = event.recipes

    let recipes = [
        // fuel
        campfireRecipe('kubejs:straw_briquette', 'kubejs:wet_straw_briquette', 200),
        campfireRecipe('kubejs:sawdust_briquette', 'kubejs:creosoted_sawdust_briquette', 200),
        campfireRecipe('kubejs:coal_briquette', 'kubejs:wet_coal_briquette', 200),
        campfireRecipe('kubejs:coal_briquette', 'kubejs:creosoted_coal_briquette', 100),
        campfireRecipe('kubejs:charcoal_briquette', 'kubejs:creosoted_charcoal_briquette', 200),
        campfireRecipe('kubejs:coal_briquette', 'kubejs:bound_coal_briquette', 200),
        campfireRecipe('kubejs:charcoal_briquette', 'kubejs:bound_charcoal_briquette', 200),

        // food
        campfireRecipe('frostedheart:cooked_whale_meat', 'frostedheart:raw_whale_meat', 400),
        campfireRecipe('frostedheart:cooked_polar_bear_meat', 'frostedheart:polar_bear_meat', 400),
        campfireRecipe('frostedheart:cooked_wolf_meat', 'frostedheart:wolf_meat', 300),
        campfireRecipe('frostedheart:cooked_fox_meat', 'frostedheart:fox_meat', 200),
        campfireRecipe('frostedheart:cooked_squid_tentacles', 'frostedheart:squid_tentacles', 100),

        campfireRecipe('frostedheart:rye_bread', 'frostedheart:raw_rye_bread', 200),
        campfireRecipe('frostedheart:black_bread', 'kubejs:sawdust_rye_dough', 200),

        // metal
        campfireRecipe('#forge:ingots/tin', 'frostedheart:gray_tin_ingot', 600),

        // permafrost
        campfireRecipe('frostedheart:buried_mycelium', 'frostedheart:mycelium_permafrost', 200),
        campfireRecipe('minecraft:coarse_dirt', 'frostedheart:coarse_dirt_permafrost', 200),
        campfireRecipe('minecraft:coarse_dirt', 'frostedheart:dirt_permafrost', 200),
        campfireRecipe('minecraft:coarse_dirt', 'frostedheart:rooted_dirt_permafrost', 200),
        campfireRecipe('frostedheart:buried_podzol', 'frostedheart:podzol_permafrost', 200),
        campfireRecipe('minecraft:gravel', 'frostedheart:gravel_permafrost', 200),
        campfireRecipe('minecraft:sand', 'frostedheart:sand_permafrost', 200),
        campfireRecipe('minecraft:red_sand', 'frostedheart:red_sand_permafrost', 200),
    ]

    // Drink containers: item, capacity in mB, ticks to boil raw water. Snow takes twice as long.
    let drinkContainers = [
        ['frostedheart:wooden_cup_drink', 250, 200],
        ['frostedheart:fluid_bottle', 250, 200],
        ['frostedheart:iron_bottle', 1000, 600],
        ['frostedheart:leather_water_bag', 1000, 600],
        ['frostedheart:thermos', 1500, 900],
        ['frostedheart:advanced_thermos', 3000, 1800]
    ]
    let thermosColors = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
        'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black']
    thermosColors.forEach((color) => {
        drinkContainers.push(['frostedheart:' + color + '_thermos', 1500, 900])
        drinkContainers.push(['frostedheart:' + color + '_advanced_thermos', 3000, 1800])
    })
    let filled = (item, fluid, amount) => Item.of(item, "{Fluid:{FluidName:'" + fluid + "',Amount:" + amount + "}}")
    drinkContainers.forEach((entry) => {
        let hotWater = filled(entry[0], 'caupona:nail_soup', entry[1])
        recipes.push(campfireRecipe(hotWater, filled(entry[0], 'minecraft:water', entry[1]).weakNBT(), entry[2]))
        recipes.push(campfireRecipe(hotWater, filled(entry[0], 'frostedheart:snow', entry[1]).weakNBT(), entry[2] * 2))
    })
    // Vanilla water bottle
    recipes.push(campfireRecipe(
        filled('frostedheart:fluid_bottle', 'caupona:nail_soup', 250),
        Item.of('minecraft:potion', "{Potion:'minecraft:water'}").weakNBT(), 200))

    recipes.forEach((recipe) => {
        minecraft.campfire_cooking(recipe.result, recipe.ingredients)
            .cookingTime(recipe.time)
            .xp(0)
    })
})