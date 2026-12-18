// Automatically generated KubeJS recipe
ServerEvents.recipes(event => {
    const createrecipe = event.recipes.create

    //Рецепты Миксера
    createrecipe.mixing('create:veridium', ['3x minecraft:clay_ball', 'minecraft:flint', '100x minecraft:lava'])
    createrecipe.mixing('create:ochrum', ['minecraft:gravel', '5x minecraft:gold_nugget', '100x minecraft:lava'])
    createrecipe.mixing('minecraft:netherrack', ['minecraft:cobblestone', 'create:cinder_flour', '50x minecraft:lava'])
    createrecipe.mixing('create:crimsite', ['minecraft:gravel', '5x minecraft:iron_nugget', '100x minecraft:lava'])
    createrecipe.mixing('create:asurine', ['3x minecraft:clay_ball', 'minecraft:flint', '100x minecraft:water'])

    //Рецепты дробильных колёс
    createrecipe.crushing([CreateItem.of('cgs:lead_nugget', 0.5), CreateItem.of('cgs:lead_nugget', 0.1)], 'minecraft:basalt')
    createrecipe.crushing([CreateItem.of('minecraft:blaze_powder', 0.25)], 'create:scoria')

    //Рецепт полирования
    createrecipe.sandpaper_polishing('2x minecraft:pointed_dripstone', 'minecraft:dripstone_block')

    //Рецепт компактинга
    createrecipe.compacting('minecraft:leather', '4x minecraft:rotten_flesh').heated()

    //Крафт
    event.shaped('minecraft:bell', [
        'AAA',
        'BCB',
        'B B'
    ], {
        A: 'minecraft:stick',
        B: 'minecraft:gold_ingot',
        C: 'minecraft:iron_ingot'
    })
});
