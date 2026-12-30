JEIEvents.information((event) => {
    let recipes = [
        {
            items: ["frostedheart:energy_core"],
            description: [Text.translate("info.jei.the_winter_rescue.energy_core")]
        },
        {
            items: [],
            description: [Text.translate("info.jei.the_winter_rescue.power_glitch")]
        },
        {
            items: [
                "create:mechanical_drill",
                "create:mechanical_bearing"
            ],
            description: [Text.translate("info.jei.the_winter_rescue.later_tech")]
        }
    ];
    recipes.forEach((recipe) => {
        recipe.items.forEach((item) => {
            event.addItem(item, recipe.description);
        })
    })

    global.DISABLED_ITEM.forEach((item) => {
        if (!Item.of(item).isEmpty()) {
            event.addItem(item, [Text.translate("info.jei.the_winter_rescue.disabled")])
        }
    })
})
