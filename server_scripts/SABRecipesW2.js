ServerEvents.tags('item', event => {
    event.add('c:hidden_from_recipe_viewers', [
        's_a_b:minus',
        's_a_b:copmositearmor',
        's_a_b:nickelalloysteel',
        's_a_b:cardboard'
    ])
})

ServerEvents.recipes(event => {

    // --- СПЛАВЫ И БАЗОВЫЕ БЛОКИ (COMPACTING / PRESSING) ---

    event.custom({
        "type": "create:compacting",
        "ingredients": [
            { "item": "kubejs:titan_ingot" },
            { "item": "kubejs:wolfram_ingot" },
            { "item": "kubejs:wolfram_ingot" },
            { "item": "kubejs:titan_ingot" },
            { "item": "create:iron_sheet" }
        ],
        "results": [
            { "id": "kubejs:titanwolfram_alloy", "count": 1 }
        ],
        "heat_requirement": "heated"
    })

    event.custom({
        "type": "create:compacting",
        "ingredients": [
            { "item": "kubejs:titanwolfram_alloy" },
            { "item": "kubejs:titanwolfram_alloy" },
            { "item": "createbigcannons:bronze_block" }
        ],
        "results": [
            { "id": "kubejs:ultimate_alloy", "count": 1 }
        ],
        "heat_requirement": "superheated"
    })

    event.custom({
        "type": "create:compacting",
        "ingredients": [
            { "item": "s_a_b:steelblock" },
            { "item": "kubejs:titanwolfram_alloy" }
        ],
        "results": [
            { "id": "s_a_b:doublesteelblock", "count": 1 }
        ],
        "heat_requirement": "superheated"
    })

    event.custom({
        "type": "create:compacting",
        "ingredients": [
            { "item": "s_a_b:doublesteelblock" },
            { "item": "kubejs:ultimate_alloy" },
            { "item": "kubejs:ultimate_alloy" }
        ],
        "results": [
            { "id": "s_a_b:hardsteelblock", "count": 1 }
        ],
        "heat_requirement": "superheated"
    })

    event.custom({
        "type": "create:compacting",
        "ingredients": [
            { "item": "s_a_b:lightsteelblock" },
            { "item": "kubejs:titan_ingot" },
            { "item": "kubejs:wolfram_ingot" },
            { "item": "kubejs:wolfram_ingot" }
        ],
        "results": [
            { "id": "s_a_b:steelblock", "count": 1 }
        ],
        "heat_requirement": "heated"
    })

    event.custom({
        "type": "create:pressing",
        "ingredients": [
            { "item": "kubejs:titan_ingot" }
        ],
        "results": [
            { "id": "s_a_b:lightsteelblock", "count": 1 }
        ]
    })

    event.custom({
        "type": "create:compacting",
        "ingredients": [
            { "item": "s_a_b:rustedsteel" },
            { "item": "s_a_b:rustedsteel" },
            { "item": "s_a_b:rustedsteel" },
            { "item": "s_a_b:rustedsteel" }
        ],
        "results": [
            { "id": "s_a_b:rustedsteelblock", "count": 1 }
        ]
    })

    event.custom({
        "type": "create:mixing",
        "ingredients": [
            { "item": "s_a_b:steelblock" },
            { "item": "minecraft:orange_dye" },
            { "item": "minecraft:brown_dye" }
        ],
        "results": [
            { "id": "s_a_b:rustedsteelblock", "count": 1 }
        ],
        "heat_requirement": "heated"
    })
    
    // титан
    let inter_three = 'kubejs:titan_ore'

    event.recipes.create.sequenced_assembly(
        [
            'kubejs:titan_ingot'
        ],
        'kubejs:titan_ore', 
        [
            event.recipes.create.filling(inter_three, [inter_three, Fluid.of('minecraft:lava', 750)]),
            event.recipes.create.deploying(inter_three, [inter_three, 'cgs:charcoal_dust']),
            event.recipes.create.filling(inter_three, [inter_three, Fluid.of('aeronautics:levitite_blend', 350)]),
            event.recipes.create.pressing(inter_three, [inter_three]),
            event.recipes.create.deploying(inter_three, [inter_three, 'minecraft:powder_snow_bucket']),
            event.recipes.create.cutting(inter_three, inter_three),
        ]
    ).transitionalItem(inter_three).loops(3)

    //вольфрам
    let inter_four = 'kubejs:wolfram_ore'

    event.recipes.create.sequenced_assembly(
        [
            'kubejs:wolfram_ingot'
        ],
        'kubejs:wolfram_ore', 
        [
            event.recipes.create.deploying(inter_four, [inter_four, 'cgs:niter']),
            event.recipes.create.deploying(inter_four, [inter_four, 'create:blaze_cake']),
            event.recipes.create.filling(inter_four, [inter_four, Fluid.of('minecraft:water', 500)]),
            event.recipes.create.pressing(inter_four, [inter_four]),
            event.recipes.create.deploying(inter_four, [inter_four, 'cgs:charcoal_dust']),
            event.recipes.create.filling(inter_four, [inter_four, Fluid.of('minecraft:lava', 500)]),
        ]
    ).transitionalItem(inter_four).loops(3)


    // =========================================================================
    // ПОКРАСКА И КАМУФЛЯЖ БЛОКОВ (MIXING)
    // 1. Без нагрева: простые 1-компонентные цвета (1 краситель или 1 природный блок).
    // 2. Heated (нагрев): сложные 2-компонентные оттенки и знаки (2 красителя / куст).
    // 3. Superheated (перегрев): 3+ компонентные смеси и все сложные камуфляжи.
    // =========================================================================

    const blocks = [
        { base: 's_a_b:lightsteelblock', suffix: 'lightsteelblock', short: 'lightsteel' },
        { base: 's_a_b:steelblock',      suffix: 'steelblock',      short: 'steel' },
        { base: 's_a_b:doublesteelblock',suffix: 'doublesteelblock',short: 'doublesteel' },
        { base: 's_a_b:hardsteelblock',  suffix: 'hardsteelblock',  short: 'hardsteel' }
    ];

    blocks.forEach(b => {
        // --- ТИП 1 ---
        const tier1 = [
            { item: 'minecraft:black_dye',      out: `s_a_b:black${b.suffix}` },
            { item: 'minecraft:blue_dye',       out: `s_a_b:blue${b.suffix}` },
            { item: 'minecraft:brown_dye',      out: `s_a_b:brown${b.suffix}` },
            { item: 'minecraft:cyan_dye',       out: `s_a_b:cyan${b.suffix}` },
            { item: 'minecraft:gray_dye',       out: `s_a_b:gray${b.suffix}` },
            { item: 'minecraft:green_dye',      out: `s_a_b:green${b.suffix}` },
            { item: 'minecraft:light_blue_dye', out: `s_a_b:lightblue${b.suffix}` },
            { item: 'minecraft:light_gray_dye', out: `s_a_b:lightgray${b.suffix}` },
            { item: 'minecraft:lime_dye',       out: `s_a_b:lime${b.suffix}` },
            { item: 'minecraft:magenta_dye',    out: `s_a_b:magenta${b.suffix}` },
            { item: 'minecraft:orange_dye', out: b.short === 'hardsteel' ? 's_a_b:orange' : `s_a_b:orange${b.suffix}` },
            { item: 'minecraft:pink_dye',       out: `s_a_b:pink${b.suffix}` },
            { item: 'minecraft:purple_dye',     out: `s_a_b:purple${b.suffix}` },
            { item: 'minecraft:red_dye',        out: `s_a_b:red${b.suffix}` },
            { item: 'minecraft:white_dye',      out: `s_a_b:white${b.suffix}` },
            { item: 'minecraft:yellow_dye',     out: `s_a_b:yellow${b.suffix}` }
        ];

        tier1.forEach(r => {
            event.custom({
                "type": "create:mixing",
                "ingredients": [
                    { "item": b.base },
                    { "item": r.item }
                ],
                "results": [
                    { "id": r.out, "count": 1 }
                ]
            });
        });

        // --- ТИП 2 ---
        const tier2 = [
            { items: ['minecraft:blue_dye', 'minecraft:white_dye'],          out: `s_a_b:colonial${b.suffix}` },
            { items: ['minecraft:purple_dye', 'minecraft:gray_dye'],         out: `s_a_b:${b.suffix}colored_29` },
            { items: ['minecraft:cyan_dye', 'minecraft:blue_dye'],           out: `s_a_b:${b.suffix}colored_31` },
            { items: ['minecraft:brown_dye', 'minecraft:orange_dye'],        out: `s_a_b:${b.suffix}dirt` },
            { items: ['minecraft:yellow_dye', 'minecraft:yellow_dye'],       out: `s_a_b:${b.suffix}gelb` },
            { items: ['minecraft:green_dye', 'minecraft:lime_dye'],          out: `s_a_b:${b.suffix}grass` },
            { items: ['minecraft:orange_dye', 'minecraft:dead_bush'],        out: `s_a_b:${b.suffix}grassbadlands` },
            { items: ['minecraft:green_dye', 'minecraft:white_dye'],         out: `s_a_b:${b.short}grasssnowy` },
            { items: ['minecraft:yellow_dye', 'minecraft:lime_dye'],         out: `s_a_b:${b.suffix}grasssvanna` },
            { items: ['minecraft:green_dye', 'minecraft:gray_dye'],          out: `s_a_b:${b.suffix}grassswamp` },
            { items: ['minecraft:light_blue_dye', 'minecraft:white_dye'],    out: `s_a_b:${b.suffix}lightsky` },
            { items: ['minecraft:red_dye', 'minecraft:brown_dye'],           out: `s_a_b:${b.suffix}rotbraun` },
            { items: ['minecraft:red_dye', 'minecraft:black_dye'],           out: `s_a_b:${b.suffix}shipbottom` },
            { items: ['minecraft:gray_dye', 'minecraft:black_dye'],          out: `s_a_b:${b.suffix}slate` },
            { items: ['minecraft:gray_dye', 'minecraft:light_gray_dye'],     out: `s_a_b:${b.suffix}stone` },
            { items: ['minecraft:black_dye', 'minecraft:cyan_dye'],          out: `s_a_b:warden${b.suffix}` }
        ];

        tier2.forEach(r => {
            event.custom({
                "type": "create:mixing",
                "ingredients": [{ "item": b.base }].concat(r.items.map(i => ({ "item": i }))),
                "results": [
                    { "id": r.out, "count": 1 }
                ],
                "heat_requirement": "heated"
            });
        });

        // --- ТИП 3 ---
        const tier3 = [
            // Камуфляжные блоки 
            { items: ['minecraft:sand'],                                                                 out: b.short === 'lightsteel' ? 's_a_b:lightsteelcamodesert' : `s_a_b:${b.suffix}camodesert` },
            { items: ['minecraft:red_sand'],                                                             out: b.short === 'lightsteel' ? 's_a_b:lightsteelcamomesa'   : `s_a_b:${b.suffix}camomesa` },
            { items: ['minecraft:snow_block'],                                                           out: b.short === 'lightsteel' ? 's_a_b:lightsteelcamosnow'   : `s_a_b:${b.suffix}camosnow` },
            { items: ['minecraft:green_dye', 'minecraft:green_dye', 'minecraft:brown_dye'],              out: b.short === 'lightsteel' ? 's_a_b:lightsteelcamoforest' : `s_a_b:${b.suffix}camoforest` },
            { items: ['minecraft:green_dye', 'minecraft:green_dye', 'minecraft:lime_dye'],               out: b.short === 'lightsteel' ? 's_a_b:lightsteelcamojungle' : `s_a_b:${b.suffix}camojungle` },
            { items: ['minecraft:yellow_dye', 'minecraft:green_dye', 'minecraft:brown_dye'],             out: `s_a_b:${b.suffix}camoplains` },
            { items: ['minecraft:red_dye', 'minecraft:orange_dye', 'minecraft:brown_dye'],               out: `s_a_b:${b.suffix}camoreddesert` },
            { items: ['minecraft:light_blue_dye', 'minecraft:white_dye', 'minecraft:cyan_dye'],          out: `s_a_b:${b.suffix}camosky` },
            { items: ['minecraft:green_dye', 'minecraft:brown_dye', 'minecraft:gray_dye'],               out: b.short === 'lightsteel' ? 's_a_b:lightsteelcamoswamp'  : `s_a_b:${b.suffix}camoswamp` },
            { items: ['minecraft:green_dye', 'minecraft:white_dye', 'minecraft:gray_dye'],               out: b.short === 'lightsteel' ? 's_a_b:lightsteelcamotaiga'  : `s_a_b:${b.suffix}camotaiga` },

            // Сложные 3-компонентные окрасы
            { items: ['minecraft:black_dye', 'minecraft:green_dye', 'minecraft:brown_dye'],              out: `s_a_b:${b.suffix}_4bo` },
            { items: ['minecraft:yellow_dye', 'minecraft:yellow_dye', 'minecraft:black_dye'],            out: `s_a_b:${b.suffix}amt_7` },
            { items: ['minecraft:red_dye', 'minecraft:red_dye', 'minecraft:orange_dye'],                 out: `s_a_b:${b.suffix}brightred` },
            { items: ['minecraft:red_dye', 'minecraft:yellow_dye', 'minecraft:blue_dye'],                out: `s_a_b:${b.suffix}coloredparade` },
            { items: ['minecraft:red_dye', 'minecraft:brown_dye', 'minecraft:black_dye'],                out: `s_a_b:${b.suffix}colored_32` },
            { items: ['minecraft:green_dye', 'minecraft:brown_dye', 'minecraft:yellow_dye'],             out: `s_a_b:${b.suffix}colored_33` },
            { items: ['minecraft:gray_dye', 'minecraft:gray_dye', 'minecraft:black_dye'],                out: `s_a_b:${b.suffix}deepslate` },
            { items: ['minecraft:lime_dye', 'minecraft:lime_dye', 'minecraft:green_dye'],                out: `s_a_b:${b.suffix}grassjungle` },
            { items: ['minecraft:yellow_dye', 'minecraft:black_dye', 'minecraft:yellow_dye'],            out: `s_a_b:${b.suffix}hazard` },
            { items: ['minecraft:yellow_dye', 'minecraft:gray_dye', 'minecraft:white_dye'],              out: `s_a_b:${b.suffix}luftwaffeyellow` },
            { items: ['minecraft:blue_dye', 'minecraft:blue_dye', 'minecraft:black_dye'],                out: `s_a_b:macraggeblue${b.suffix}` },
            { items: ['minecraft:purple_dye', 'minecraft:gray_dye', 'minecraft:light_gray_dye'],         out: `s_a_b:${b.suffix}mycelium` },
            { items: ['minecraft:green_dye', 'minecraft:yellow_dye', 'minecraft:brown_dye'],             out: `s_a_b:olive${b.short === 'steel' ? 'steelblock' : b.short}` },
            { items: ['minecraft:black_dye', 'minecraft:white_dye', 'minecraft:blue_dye'],               out: `s_a_b:${b.suffix}panzergrau` },
            { items: ['minecraft:brown_dye', 'minecraft:brown_dye', 'minecraft:orange_dye'],             out: `s_a_b:${b.suffix}podzol` },
            { items: ['minecraft:green_dye', 'minecraft:brown_dye', 'minecraft:lime_dye'],               out: `s_a_b:${b.suffix}spruceleaves` },
            { items: ['minecraft:gray_dye', 'minecraft:light_gray_dye', 'minecraft:white_dye'],          out: `s_a_b:${b.suffix}usagrey` },

            { items: ['minecraft:green_dye', 'minecraft:light_gray_dye', 'minecraft:gray_dye'],          out: `s_a_b:${b.suffix}grasstaiga` }
        ];

        tier3.forEach(r => {
            event.custom({
                "type": "create:mixing",
                "ingredients": [{ "item": b.base }].concat(r.items.map(i => ({ "item": i }))),
                "results": [
                    { "id": r.out, "count": 1 }
                ],
                "heat_requirement": "superheated"
            });
        });
    });

    // --- ЗНАКИ (MIXING) ---
    const signs = [
        { items: ['minecraft:black_dye', 'minecraft:white_dye'],                                             out: 's_a_b:bundeswehrcross', heat: 'heated' },
        { items: ['minecraft:blue_dye', 'minecraft:white_dye'],                                              out: 's_a_b:colonialsign',    heat: 'superheated' },
        { items: ['minecraft:pink_dye', 'minecraft:light_blue_dye', 'minecraft:white_dye'],                  out: 's_a_b:femboysign',      heat: 'superheated' },
        { items: ['minecraft:white_dye', 'minecraft:yellow_dye'],                                            out: 's_a_b:puritysealsolo',  heat: 'heated' },
        { items: ['minecraft:white_dye', 'minecraft:yellow_dye', 'minecraft:yellow_dye'],                    out: 's_a_b:puritysealduo',   heat: 'superheated' },
        { items: ['minecraft:white_dye', 'minecraft:yellow_dye', 'minecraft:yellow_dye', 'minecraft:yellow_dye'], out: 's_a_b:puritysealtrio', heat: 'superheated' },
        { items: ['minecraft:red_dye'],                                                                      out: 's_a_b:redstar',         heat: 'heated' },
        { items: ['minecraft:white_dye'],                                                                    out: 's_a_b:whitestar',       heat: 'heated' }
    ];

    signs.forEach(s => {
        const recipe = {
            "type": "create:mixing",
            "ingredients": [{ "item": "s_a_b:lightsteelblock" }].concat(s.items.map(i => ({ "item": i }))),
            "results": [
                { "id": s.out, "count": 1 }
            ]
        };
        if (s.heat) recipe.heat_requirement = s.heat;
        event.custom(recipe);
    });

    // --- КАМНЕРЕЗ (STONECUTTING) ---

    event.custom({
        "type": "minecraft:stonecutting",
        "ingredient": { "item": "s_a_b:steelblock" },
        "result": { "id": "s_a_b:profiledsheeting", "count": 2 }
    })

    // Латунные буквы и символы (count: 1)
    const brassItems1 = [
        's_a_b:brassexclamation', 's_a_b:brassa', 's_a_b:brassb', 's_a_b:brassc', 's_a_b:brassd',
        's_a_b:brasse', 's_a_b:brassf', 's_a_b:brassg', 's_a_b:brassh', 's_a_b:brassi',
        's_a_b:brassj', 's_a_b:brasssha', 's_a_b:brassl', 's_a_b:brassm', 's_a_b:brassn',
        's_a_b:brasso', 's_a_b:brassp', 's_a_b:brassq', 's_a_b:brassr', 's_a_b:brasss',
        's_a_b:brasst', 's_a_b:brassu', 's_a_b:brassv', 's_a_b:brassw', 's_a_b:brassx',
        's_a_b:brassy', 's_a_b:brassz', 's_a_b:brass_0', 's_a_b:brass_1', 's_a_b:brass_2',
        's_a_b:brass_3', 's_a_b:brass_4', 's_a_b:brass_5', 's_a_b:brass_6', 's_a_b:brass_7',
        's_a_b:brass_8', 's_a_b:brass_9', 's_a_b:brassae', 's_a_b:brasscc',
        's_a_b:brassch', 's_a_b:brasscomma', 's_a_b:brassdd', 's_a_b:brassdot', 's_a_b:brassdoubledot',
        's_a_b:brassequality', 's_a_b:brassff', 's_a_b:brassgg', 's_a_b:brassii', 's_a_b:brassk',
        's_a_b:brassll', 's_a_b:brassminus', 's_a_b:brassmyagkii', 's_a_b:brassplus', 's_a_b:brasspp',
        's_a_b:brassquestion', 's_a_b:brasssh', 's_a_b:brasstverdii', 's_a_b:brassultramar',
        's_a_b:brassuu', 's_a_b:brassya', 's_a_b:brassyi', 's_a_b:brasszh', 's_a_b:brasszz',
        's_a_b:brassyu', 's_a_b:brassbb'
    ];

    brassItems1.forEach(id => {
        event.custom({
            "type": "minecraft:stonecutting",
            "ingredient": { "item": "create:brass_sheet" },
            "result": { "id": id, "count": 1 }
        });
    });

    // Стальные буквы и символы (count: 1)
    const steelSymbols1 = ['s_a_b:b', 's_a_b:bb', 's_a_b:ultramar'];
    steelSymbols1.forEach(id => {
        event.custom({
            "type": "minecraft:stonecutting",
            "ingredient": { "item": "createbigcannons:steel_block" },
            "result": { "id": id, "count": 1 }
        });
    });

    // Стальные буквы и символы(count: 4)
    const steelSymbols4 = [
        's_a_b:c', 's_a_b:cc', 's_a_b:ch', 's_a_b:comma', 's_a_b:d', 's_a_b:dd', 's_a_b:dot',
        's_a_b:doubledot', 's_a_b:e', 's_a_b:eight', 's_a_b:equality', 's_a_b:exclamation',
        's_a_b:f', 's_a_b:ff', 's_a_b:five', 's_a_b:four', 's_a_b:g', 's_a_b:gg', 's_a_b:h',
        's_a_b:i', 's_a_b:ii', 's_a_b:j', 's_a_b:k', 's_a_b:l', 's_a_b:ll', 's_a_b:m',
        's_a_b:myag', 's_a_b:n', 's_a_b:nine', 's_a_b:o', 's_a_b:one', 's_a_b:p', 's_a_b:plus',
        's_a_b:pp', 's_a_b:q', 's_a_b:question', 's_a_b:r', 's_a_b:s', 's_a_b:seven', 's_a_b:sh',
        's_a_b:sha', 's_a_b:six', 's_a_b:t', 's_a_b:three', 's_a_b:tverd', 's_a_b:two', 's_a_b:u',
        's_a_b:uu', 's_a_b:v', 's_a_b:w', 's_a_b:x', 's_a_b:y', 's_a_b:ya', 's_a_b:yi',
        's_a_b:yu', 's_a_b:z', 's_a_b:zero', 's_a_b:zh', 's_a_b:zz'
    ];

    steelSymbols4.forEach(id => {
        event.custom({
            "type": "minecraft:stonecutting",
            "ingredient": { "item": "createbigcannons:steel_block" },
            "result": { "id": id, "count": 4 }
        });
    });
});
