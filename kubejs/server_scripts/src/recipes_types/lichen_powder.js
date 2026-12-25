ServerEvents.recipes(event => {
    const powder = "frostedheart:raw_lichen_powder"
    const materials = [
        ["moss_block", "2x " + powder],
        ["moss_carpet", powder],
        ["glow_lichen", powder]
    ]
    materials.forEach(([name, output]) => {
        const input = "minecraft:" + name
        event.recipes.create.milling([output], input)
            .id("the_winter_rescue:create/milling/lichen_powder_from_" + name)
        event.recipes.stone_age.millstone(output, input, powder)
            .secondChance(0)
            .activateCount(1)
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
