ServerEvents.recipes((event) => {
    // Taken apart at the copying desk: experience for one item, and a hint while the team still has one coming.
    function inspire(item, experience) {
		event.custom({
			type: "frostedresearch:inspire",
			item: Item.of(item).toJson(),
			amount: experience
		})
	}

        inspire("kubejs:damaged_gpu", 100)
        inspire("kubejs:damaged_circuit_board", 60)
        inspire("kubejs:damaged_electric_motor", 50)
        inspire("kubejs:damaged_camera", 50)
        inspire("kubejs:burnt_circuit_board", 20)
        inspire("kubejs:broken_robot_1", 200)
        inspire("kubejs:broken_robot_2", 200)
        inspire("frostedheart:ferrocerium_fire_starter", 50)
        inspire("frostedresearch:intelligence", 250)


})