ServerEvents.recipes(event => {
    const vegetables = new Set(["minecraft:carrot", "minecraft:potato", "minecraft:beetroot"])
    for (const tag of ["#forge:vegetables", "#caupona:vegetables"]) {
        Ingredient.of(tag).getItemIds().forEach(id => vegetables.add(String(id)))
    }
    vegetables.delete("frostedheart:military_rations")
    vegetables.delete("frostedheart:dried_vegetables")
    vegetables.delete("frostedheart:dried_vegetable_bar")
    vegetables.delete("frostedheart:raw_lichen_powder")
    vegetables.delete("frostedheart:roasted_lichen_powder")
    vegetables.delete("frostedheart:roasted_raw_lichen_powder")

    vegetables.forEach(id => {
        const stack = Item.of(id)
        const food = stack.getFoodProperties(null)
        if (!food || food.getNutrition() <= 0) return

        const efficiency = id === "frostedheart:lichen_powder" ? 0.5 : 1
        const nutrition = food.getNutrition() * efficiency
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
    })
})
