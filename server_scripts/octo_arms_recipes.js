// Create: Octo Arms 1.8.0. Safe when the mod is absent.
ServerEvents.recipes(event => {
    if (!Platform.isLoaded('tentaworks')) return

    const id = 'tentaworks:'
    ;[
        'mechanical_crafting/copper_tentacle_rig',
        'mechanical_crafting/netherite_tentacle_rig',
        'sequenced_assembly/tentacle',
        'smithing/netherite_tentacle_rig'
    ].forEach(name => event.remove({ id: id + name }))

    const intermediate = 'tentaworks:incomplete_tentacle'
    event.recipes.create.sequenced_assembly(
        ['tentaworks:tentacle'],
        'create:piston_extension_pole',
        [
            event.recipes.create.deploying(intermediate, [intermediate, 'create:sticker']),
            event.recipes.create.deploying(intermediate, [intermediate, 'simulated:spring']),
            event.recipes.create.deploying(intermediate, [intermediate, 'kubejs:titan_ingot']),
            event.recipes.create.pressing(intermediate, [intermediate]),
            event.recipes.create.deploying(intermediate, [intermediate, 'simulated:spring']),
            event.recipes.create.deploying(intermediate, [intermediate, 'kubejs:wolfram_ingot'])
        ]
    ).transitionalItem(intermediate).loops(5).id('kubejs:octo_arms/tentacle')

    const mechanical = (name, pattern, key, result) => event.custom({
        type: 'create:mechanical_crafting', accept_mirrored: true, category: 'misc',
        pattern: pattern, key: key, result: { id: result, count: 1 }
    }).id('kubejs:octo_arms/' + name)
    const item = id => ({ item: id })

    mechanical('copper_rig', ['TIPIT', 'IWKWI', 'TWTI '], {
        T: item('tentaworks:tentacle'), P: item('create:precision_mechanism'),
        I: item('kubejs:titan_ingot'), K: item('create:copper_backtank'),
        W: item('kubejs:wolfram_ingot')
    }, 'tentaworks:copper_tentacle_rig')

    mechanical('netherite_rig', ['AANAA', 'AHMHA', 'AHR A', ' A A '], {
        A: item('kubejs:titanwolfram_alloy'), N: item('minecraft:netherite_ingot'),
        H: item('protection_pixel:heatoverlockingmechanism'), M: item('powergrid:electric_motor'),
        R: item('tentaworks:copper_tentacle_rig')
    }, 'tentaworks:netherite_tentacle_rig')
})
