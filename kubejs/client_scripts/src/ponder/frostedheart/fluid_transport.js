Ponder.registry(event => {
    event.create(["create:mechanical_pump", "frostedresearch:experiment_notebook"])
        .tag("frostedheart:ponder")
        .scene("fluid_transport_trial", "Test fluid transport", "kubejs:town_building", scene => {
            scene.configureBasePlate(0, 0, 7)
            scene.scaleSceneView(0.85)
            scene.world.setBlocks([0, 1, 0, 6, 5, 6], "minecraft:air", false)
            scene.world.setBlocks([0, 0, 0, 6, 0, 6], "minecraft:stone_bricks", false)
            scene.showBasePlate()

            const source = [1, 1, 4]
            const inlet = [2, 1, 4]
            const pump = [3, 1, 4]
            const outlet = [4, 1, 4]
            const receiver = [5, 1, 4]
            const cog = [3, 1, 3]
            const crank = [4, 1, 3]

            const place = (pos, id) => {
                scene.world.setBlocks(pos, id, false)
                scene.world.showSection(pos, Direction.DOWN)
            }
            place(source, "charcoal_pit:barrel")
            place(receiver, "charcoal_pit:barrel")
            scene.text(75, "Put one bucket of water in the supply barrel. Leave the receiving barrel empty.", [1.5, 1.7, 4.5]).attachKeyFrame()
            scene.showControls(50, [1.5, 2, 4.5], "right").withItem("minecraft:water_bucket")
            scene.idle(85)

            place(pump, "create:mechanical_pump")
            scene.world.modifyBlock(pump, state => state.with("facing", "east"), false)
            for (const pipe of [inlet, outlet]) {
                place(pipe, "create:fluid_pipe")
                scene.world.modifyBlock(pipe, state => state.with("west", "true").with("east", "true")
                    .with("north", "false").with("south", "false").with("up", "false").with("down", "false"), false)
            }
            scene.text(85, "Connect one straight pipe on each side. The arrow on the pump must point toward the receiving barrel.", [3.5, 1.7, 4.5]).attachKeyFrame()
            scene.overlay.showLine("blue", [2.5, 2.1, 4.5], [4.55, 2.1, 4.5], 85)
            scene.overlay.showLine("blue", [4.2, 2.1, 4.2], [4.55, 2.1, 4.5], 85)
            scene.overlay.showLine("blue", [4.2, 2.1, 4.8], [4.55, 2.1, 4.5], 85)
            scene.idle(95)

            place(cog, "steampowered:bronze_cogwheel")
            scene.world.modifyBlock(cog, state => state.with("axis", "x"), false)
            place(crank, "create:hand_crank")
            scene.world.modifyBlock(crank, state => state.with("facing", "east"), false)
            scene.text(85, "Mesh a small cogwheel with the pump. Attach the crank to the cogwheel's axle.", [3.5, 1.7, 3.5]).attachKeyFrame()
            scene.idle(95)

            scene.text(100, "With the Experiment Notebook, register the supply barrel first and the receiving barrel second.", [1.5, 1.7, 4.5]).attachKeyFrame()
            scene.showControls(35, [1.5, 2, 4.5], "right").withItem("frostedresearch:experiment_notebook")
            scene.idle(45)
            scene.showControls(35, [5.5, 2, 4.5], "right").withItem("frostedresearch:experiment_notebook")
            scene.idle(65)

            scene.text(100, "Turn the crank until the notebook records 1,000 mB delivered.", [4.5, 1.65, 3.5]).attachKeyFrame()
            scene.showControls(50, [4.5, 2, 3.5], "right")
            scene.world.setKineticSpeed(crank, 32)
            scene.world.setKineticSpeed(cog, 32)
            scene.world.setKineticSpeed(pump, -32)
            scene.idle(110)
        })
})
