ServerEvents.recipes(event => {
    // Only the raw item is an input. The second argument can override nutrition or specify a cooked item.
    function addJuice(id, nutritionSource, efficiency) {
        let nutrition = nutritionSource
        if (typeof nutritionSource !== "number") {
            const food = Item.of(nutritionSource || id).getFoodProperties(null)
            if (!food || food.getNutrition() <= 0) return

            nutrition = food.getNutrition()
        }
        nutrition *= efficiency || 1
        const path = id.replace(":", "/")
        const fluid = "kubejs:vegetable_juice"
        event.custom({
            type: "create:compacting",
            ingredients: [{ item: id }],
            results: [{ fluid: fluid, amount: nutrition * 40 }]
        }).id(`the_winter_rescue:create/compacting/vegetable_juice/${path}`)
        event.custom({
            type: "immersiveengineering:squeezer",
            input: { item: id },
            fluid: { fluid: fluid, amount: nutrition * 50 },
            energy: 12800
        }).id(`the_winter_rescue:squeezer/vegetable_juice/${path}`)
    }

    addJuice("minecraft:potato", "minecraft:baked_potato")
    addJuice("minecraft:carrot", 5)
    addJuice("minecraft:beetroot", 4)
    addJuice("frostedheart:white_turnip_block", 4)
    addJuice("caupona:fresh_wolfberry_leaves")
    addJuice("frostedheart:lichen_powder", "frostedheart:roasted_lichen_powder", 0.5)
})
