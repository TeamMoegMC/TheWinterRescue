Ponder.registry((event) => {
    // Tier 1
    event.create(["frostedheart:generator", "frostedheart:generator_core_t1", "frostedheart:generator_amplifier_r1", "frostedheart:generator_brick"])
        .tag("frostedheart:ponder")
        .scene("basic_usage", "", "kubejs:generator_t1", (scene) => {
            scene.showBasePlate()
            scene.idle(20)

            // Generic build
            let block1 = [
                [4, 1, 0, 0, 1, 4],
                [4, 2, 0, 0, 2, 4],
                [4, 3, 0, 0, 3, 4],
                [4, 4, 0, 0, 4, 4]
            ]
            block1.forEach((pos) => {
                scene.world.showSection(pos, Direction.DOWN)
                scene.addKeyframe()
                scene.idle(40)
            })

            // text
            scene.addKeyframe()
            scene.overlay.showOutline("blue", {}, [2.5, 2, 1], 40)
            scene.overlay.showText(40)
                .text("R-Click to assemble")
                .pointAt([2.5, 2.5, 1])
            scene.idle(20)
            scene.showControls(40, [2, 2.5, 1], "right")
                .withItem("immersiveengineering:hammer")
            scene.world.moveSection(scene.world.showIndependentSectionImmediately([1, 6, 1, 3, 10, 3]), [0, -5, 0], 0)
            scene.world.replaceBlocks([1, 1, 1, 3, 4, 3], "minecraft:air", true)
            scene.idle(40)
        })

    // Tier 2
    event.create(["frostedheart:generator_t2", "frostedheart:invar_block"])
        .tag("frostedheart:ponder")
        .scene("basic_usage", "", "kubejs:generator_t2", (scene) => {
            scene.scaleSceneView(0.5)
            scene.showBasePlate()
            scene.idle(10)

            // Generic build
            let block1 = [
                [4, 1, 0, 0, 1, 4],
                [4, 2, 0, 0, 2, 4],
                [4, 3, 0, 0, 3, 4],
                [4, 4, 0, 0, 4, 4],
                [4, 5, 0, 0, 5, 4],
                [4, 6, 0, 0, 6, 4],
                [4, 7, 0, 0, 7, 4]
            ]
            block1.forEach((pos) => {
                scene.world.showSection(pos, Direction.DOWN)
                scene.addKeyframe()
                scene.idle(40)
            })

            // text
            scene.addKeyframe()
            scene.overlay.showOutline("blue", {}, [2.5, 2, 1], 40)
            scene.overlay.showText(40)
                .text("R-Click to assemble")
                .pointAt([2.5, 2.5, 1])
            scene.idle(20)
            scene.showControls(40, [2.5, 2, 1], "right")
                .withItem("immersiveengineering:hammer")
            scene.world.moveSection(scene.world.showIndependentSectionImmediately([1, 8, 1, 3, 15, 3]), [0, -8, 0], 0)
            scene.world.replaceBlocks([1, 1, 1, 3, 7, 3], "minecraft:air", true)
            scene.idle(40)
        })

    event.create(["frostedresearch:trial_exchanger", "frostedheart:temperature_sensor"])
        .tag("frostedheart:ponder")
        .scene("tower_steam_heat", "Steam heat transfer", "kubejs:town_building", scene => {
            scene.configureBasePlate(0, 0, 9)
            scene.scaleSceneView(0.8)
            scene.world.setBlocks([0, 1, 0, 8, 5, 8], "minecraft:air", false)
            scene.world.setBlocks([0, 0, 0, 8, 0, 8], "minecraft:stone_bricks", false)
            scene.showBasePlate()
            const place = (x,y,z,id) => {
                scene.world.setBlocks([x,y,z], id, false)
                scene.world.showSection([x,y,z], Direction.DOWN)
            }
            scene.text(65, "Leave seven blocks in a straight row for the steam line.", [4.5,1.5,5.5]).attachKeyFrame()
            scene.overlay.showOutline("green", {}, [1,1,5,7,1,5], 85)
            scene.idle(75)
            place(1,1,5,"steampowered:cast_iron_burner")
            place(2,1,5,"minecraft:campfire")
            scene.idle(18)
            place(1,2,5,"steampowered:cast_iron_boiler")
            place(2,2,5,"frostedresearch:trial_exchanger")
            scene.text(90, "Supply the boiler with water. Fuel the burner and light the campfire under the first exchanger.", [2.5,2.5,5.5]).attachKeyFrame()
            scene.idle(100)
            for (let x = 3; x <= 6; x++) {
                place(x,2,5,"create:fluid_pipe")
                scene.world.modifyBlock([x,2,5], s => s.with("west","true").with("east","true").with("north","false").with("south","false").with("up","false").with("down","false"), false)
                scene.idle(6)
            }
            place(7,2,5,"frostedresearch:trial_exchanger")
            scene.idle(15)
            place(7,3,5,"frostedheart:temperature_sensor")
            scene.text(90, "Connect four straight pipes to the second exchanger. Put the air thermometer on top.", [7.5,3.5,5.5]).attachKeyFrame()
            scene.idle(100)
            scene.text(110, "Use the Experiment Notebook on the exchanger above the campfire, then on the air thermometer at the far end. Keep the valve shut for five readings.", [2.5,2.5,5.5]).attachKeyFrame()
            scene.showControls(43, [2.5,3,5.5], "right").withItem("frostedresearch:experiment_notebook")
            scene.idle(52)
            scene.showControls(43, [7.5,4,5.5], "right").withItem("frostedresearch:experiment_notebook")
            scene.idle(65)
            scene.text(75, "When prompted, use the same exchanger with an empty hand to open the valve.", [2.5,2.5,5.5]).attachKeyFrame()
            scene.showControls(35,[2.5,3,5.5],"right")
            scene.idle(25)
            scene.world.modifyBlock([2,2,5], s => s.with("open","true"), false)
            scene.idle(60)
            scene.text(130, "Keep the far end at least 5°C warmer for ten consecutive readings. The valve closes when the test finishes.", [7.5,3.5,5.5]).attachKeyFrame()
            scene.idle(140)
            scene.world.modifyBlock([2,2,5], s => s.with("open","false"), false)
            scene.idle(20)
        })
})
