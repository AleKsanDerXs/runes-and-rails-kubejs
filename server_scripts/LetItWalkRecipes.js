ServerEvents.tags('block', event => {

    event.remove('create:safe_nbt', 'createpropulsion:platinum_fluid_tank');
    event.remove('create:safe_nbt', 'createpropulsion:platinum_fluid_vessel');
})

ServerEvents.recipes(event => {

    event.remove([
        { output: 'let_it_walk:jet_foot' },
        { output: 'let_it_walk:stabilization_module' },
        { output: 'let_it_walk:pilot_controls' },
        { output: 'let_it_walk:klaxium_ingot' },
        { output: 'let_it_walk:leg_hinge' },
        { output: 'let_it_walk:leg_swivel' },
        { output: 'let_it_walk:leg_foot' },
        { output: 'let_it_walk:climbing_foot' },
        { output: 'let_it_walk:walker_core' },
        { output: 'let_it_walk:articulation_unit' }
    ])

    event.shaped(
        Item.of('let_it_walk:jet_foot', 1), 
        [
            ' A ', 
            'DCD',
            ' B '
        ],
        {
            A: 'let_it_walk:leg_foot',  
            B: 'let_it_walk:jet_nozzle',
            C: 'createpropulsion:thruster',
            D: 'kubejs:ultimate_alloy'
        }
    )

    event.recipes.create.crushing(
        [
            CreateItem.of('kubejs:wolfram_ore', 0.0004)// 1 к 5k
        ],
        'minecraft:crying_obsidian'
    )

    event.recipes.create.crushing(
        [
            CreateItem.of('kubejs:titan_ore', 0.02) //1 к 50
        ],
        'minecraft:gilded_blackstone'
    )
    
    event.shaped(
        Item.of('let_it_walk:pilot_controls', 1),
        [
            'EAE',
            'CBC',
            ' D '
        ],
        {
            A: 'create:electron_tube',
            B: 'drivebywiretypewriter:typewriter_hub',
            C: 'create:analog_lever',
            D: 'let_it_walk:klaxium_casing',
            E: 'let_it_walk:klaxium_sheet'
        }
    )

    event.shaped(
        Item.of('let_it_walk:leg_hinge', 1), 
        [
            ' A ',
            'BCB',
            ' A '
        ], 
        {
            A: 'let_it_walk:klaxium_sheet',
            B: 'createdieselgenerators:engine_piston',
            C: 'let_it_walk:articulation_unit'
        }
    )

    event.shaped(
        Item.of('let_it_walk:leg_swivel', 1),
        [
            ' A ',
            'BCB',
            ' D '
        ],
        {
            A: 'let_it_walk:klaxium_sheet',
            B: 'simulated:swivel_bearing',
            C: 'let_it_walk:articulation_unit',
            D: 'create:shaft'
        }
    )

    event.shaped(
        Item.of('let_it_walk:leg_foot', 1),
        [
            ' A ',
            'BAB',
            'BBB'
        ],
        {
            A: 's_a_b:lightsteelblock',
            B: 'let_it_walk:klaxium_sheet'
        }
    )

    event.shaped(
        Item.of('let_it_walk:climbing_foot', 1),
        [
            'ABA',
            'BCB',
            'ABA'
        ],
        {
            A: 'let_it_walk:klaxium_spike',
            B: 'create:sticker',
            C: 'let_it_walk:leg_foot'
        }
    )

    event.shaped(
        Item.of('let_it_walk:walker_core', 1),
        [
            'ABA',
            'CDC',
            'AEA'
        ],
        {
            A: 'let_it_walk:klaxium_ingot',
            B: 'create:shaft',
            C: 'protection_pixel:heatoverlockingmechanism',
            D: 'let_it_walk:stabilization_module',
            E: 's_a_b:hardsteelblock'
        }
    )

    event.recipes.create.mixing(
    'let_it_walk:klaxium_ingot', 
    [
        '2x minecraft:copper_ingot', 
        'kubejs:titan_ingot',        
        Fluid.of('minecraft:lava', 250) 
    ]
).heated()

    let inter = 'let_it_walk:incomplete_stabilization_module' 

    event.recipes.create.sequenced_assembly(
        [
            'let_it_walk:stabilization_module' 
        ],
        'protection_pixel:heatoverlockingmechanism', 
        [
            event.recipes.create.deploying(inter, [inter, 'create:electron_tube']),
            event.recipes.create.deploying(inter, [inter, 'let_it_walk:klaxium_ingot']),
            event.recipes.create.deploying(inter, [inter, 'let_it_walk:klaxium_ingot']),
            event.recipes.create.deploying(inter, [inter, 'simulated:gimbal_sensor']),
            event.recipes.create.pressing(inter, inter)
        ]
    ).transitionalItem(inter).loops(2)

    let inter_two = 'let_it_walk:incomplete_articulation_unit' 

    event.recipes.create.sequenced_assembly(
        [
            'let_it_walk:articulation_unit'
        ],
        'let_it_walk:klaxium_sheet', 
        [
            event.recipes.create.deploying(inter_two, [inter_two, 'create:cogwheel']),
            event.recipes.create.deploying(inter_two, [inter_two, 'create:andesite_alloy']),
            event.recipes.create.filling(inter_two, [inter_two, Fluid.of('createdieselgenerators:plant_oil', 250)]),
            event.recipes.create.pressing(inter_two, inter_two)
        ]
    ).transitionalItem(inter_two).loops(1)
})
