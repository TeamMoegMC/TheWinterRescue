ServerEvents.recipes(event => {
    const powder = "frostedheart:raw_lichen_powder"
    const materials = [
        ["moss_block", 2],
        ["moss_carpet", 1],
        ["glow_lichen", 1]
    ]
    materials.forEach(([name, count]) => {
        const input = "minecraft:" + name
        event.recipes.create.milling([Item.of(powder, count)], input)
            .id("the_winter_rescue:create/milling/lichen_powder_from_" + name)
        event.custom({
            type: "stone_age:millstone",
            ingredient: { item: input },
            result: { item: powder, count: count },
            activateCount: 1
        })
            .id("the_winter_rescue:stone_age/millstone/lichen_powder_from_" + name)
    })

    const purified = "frostedheart:lichen_powder"
    event.recipes.create.mixing([purified], [powder, Fluid.of("frostedheart:lime_water", 5)])
        .id("the_winter_rescue:create/mixing/purify_lichen_powder")

    function roast(input, output) {
        const name = output.split(":")[1]
        event.recipes.minecraft.campfire_cooking(output, input).cookingTime(200)
            .id("the_winter_rescue:campfire/" + name)
        event.recipes.minecraft.smelting(output, input)
            .id("the_winter_rescue:smelting/" + name)
        event.recipes.minecraft.smoking(output, input)
            .id("the_winter_rescue:smoking/" + name)
    }
    roast(powder, "frostedheart:roasted_raw_lichen_powder")
    roast(purified, "frostedheart:roasted_lichen_powder")
})
