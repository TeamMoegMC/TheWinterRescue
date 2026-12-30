
ServerEvents.recipes((event) => {
    event.custom({
        type: "frostedheart:incubate",
        input: IEIngredient(["2x frostedheart:night_soil", "2x frostedheart:dung"]),
        output: Item.of("frostedheart:saltpeter_soil").toJson(),
        time: 1200,
        water: 2
    }).id("the_winter_rescue:incubate/saltpeter_soil")

    //event.custom(inspireRecipe("frostedheart:raw_silver", 1000));
    Ingredient.of("#forge:mushrooms")
        .getItemIds()
        .forEach((name) => {
            event.custom(incubateItemRecipe("#kubejs:straw_briquettes", name, false, "8x " + name, 2400, 1))
                .id("the_winter_rescue:incubate/" + name.split(":")[0] + "/" + name.split(":")[1])
            event.custom(incubateItemRecipe("4x #forge:dusts/wood", name, false, "4x " + name, 1200, 2))
                .id("the_winter_rescue:incubate/sawdust/" + name.split(":")[0] + "/" + name.split(":")[1])
        })
})
