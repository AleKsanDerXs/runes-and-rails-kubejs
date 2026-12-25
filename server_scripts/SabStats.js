const armorGroups = [
    {
        tag: 'modpack:light_armor',
        toughness: 12,
        hardness: 1,
        mass: 2,
        blocks: [
            "s_a_b:lightsteelblockmycelium", "s_a_b:blacklightsteelblock", "s_a_b:greenlightsteelblock", "s_a_b:graylightsteelblock",
            "s_a_b:lightsteelblockgelb", "s_a_b:lightsteelblock", "s_a_b:whitelightsteelblock", "s_a_b:pinklightsteelblock",
            "s_a_b:lightsteelblockcolored_31", "s_a_b:lightsteelblockcolored_32", "s_a_b:wardenlightsteelblock", "s_a_b:bluelightsteelblock",
            "s_a_b:limelightsteelblock", "s_a_b:lightsteelblockcolored_33", "s_a_b:brownlightsteelblock", "s_a_b:lightsteelblockgrasssvanna",
            "s_a_b:lightsteelblockamt_7", "s_a_b:coloniallightsteelblock", "s_a_b:lightsteelblockgrassbadlands", "s_a_b:lightsteelblockstone",
            "s_a_b:magentalightsteelblock", "s_a_b:lightsteelblockcamoreddesert", "s_a_b:lightsteelblock_4bo", "s_a_b:lightsteelcamojungle",
            "s_a_b:lightsteelblockdeepslate", "s_a_b:lightsteelblockgrassswamp", "s_a_b:lightsteelblockrotbraun", "s_a_b:lightsteelblockhazard",
            "s_a_b:lightsteelcamosnow", "s_a_b:lightsteelblockcolored_29", "s_a_b:lightgraylightsteelblock", "s_a_b:redlightsteelblock",
            "s_a_b:lightsteelblockgrasstaiga", "s_a_b:orangelightsteelblock", "s_a_b:lightsteelcamoswamp", "s_a_b:lightsteelblockcoloredparade",
            "s_a_b:macraggebluelightsteelblock", "s_a_b:lightsteelblockbrightred", "s_a_b:lightsteelgrasssnowy", "s_a_b:lightsteelblockpanzergrau",
            "s_a_b:lightsteelcamomesa", "s_a_b:lightsteelcamotaiga", "s_a_b:cyanlightsteelblock", "s_a_b:lightsteelblockshipbottom",
            "s_a_b:lightsteelblockgrass", "s_a_b:lightsteelblockcamosky", "s_a_b:lightbluelightsteelblock", "s_a_b:lightsteelblockslate",
            "s_a_b:lightsteelcamodesert", "s_a_b:lightsteelcamoforest", "s_a_b:lightsteelblockgrassjungle", "s_a_b:lightsteelblocklightsky",
            "s_a_b:olivelightsteel", "s_a_b:lightsteelblockpodzol", "s_a_b:purplelightsteelblock", "s_a_b:lightsteelblockcamoplains",
            "s_a_b:yellowlightsteelblock", "s_a_b:lightsteelblockdirt", "s_a_b:lightsteelblockusagrey",
        ]
    },
    {
        tag: 'modpack:basic_armor',
        toughness: 16,
        hardness: 1,
        mass: 3,
        blocks: [
            "s_a_b:wardensteelblock", "s_a_b:pinksteelblock", "s_a_b:steelblockshipbottom", "s_a_b:steelblockcamosky",
            "s_a_b:orangesteelblock", "s_a_b:steelblockdirt", "s_a_b:steelblockcoloredparade", "s_a_b:lightgraysteelblock",
            "s_a_b:steelblockgrasstaiga", "s_a_b:steelblockgrassjungle", "s_a_b:bluesteelblock", "s_a_b:yellowsteelblock", 
            "s_a_b:steelblockcolored_33", "s_a_b:steelblockcolored_32", "s_a_b:olivesteelblock", "s_a_b:steelblockcolored_31",
            "s_a_b:steelblockcamosnow", "s_a_b:steelblock_4bo", "s_a_b:steelblockdeepslate", "s_a_b:steelblockamt_7",
            "s_a_b:steelblockcamomesa", "s_a_b:redsteelblock", "s_a_b:steelblockrotbraun", "s_a_b:steelblockgrassbadlands",
            "s_a_b:steelblockcamoreddesert", "s_a_b:greensteelblock", "s_a_b:cyansteelblock", "s_a_b:steelblock",
            "s_a_b:graysteelblock", "s_a_b:macraggebluesteelblock", "s_a_b:colonialsteelblock", "s_a_b:steelblockgelb",
            "s_a_b:steelblockbrightred", "s_a_b:steelblocklightsky", "s_a_b:blacksteelblock", "s_a_b:steelblockgrasssvanna",
            "s_a_b:purplesteelblock", "s_a_b:steelblockcamojungle", "s_a_b:steelblockpodzol", "s_a_b:steelblockcamotaiga",
            "s_a_b:lightbluesteelblock", "s_a_b:steelblockhazard", "s_a_b:steelblockstone", "s_a_b:steelblockcamoforest",
            "s_a_b:steelblockcamodesert", "s_a_b:steelblockcamoplains", "s_a_b:limesteelblock", "s_a_b:whitesteelblock",
            "s_a_b:steelblockcamoswamp", "s_a_b:brownsteelblock", "s_a_b:magentasteelblock", "s_a_b:steelblockcolored_29",
            "s_a_b:steelblockslate", "s_a_b:steelblockmycelium", "s_a_b:steelblockgrass", "s_a_b:steelblockusagrey" 
        ]
    },
    {
        tag: 'modpack:double_armor',
        toughness: 24,
        hardness: 1.5,
        mass : 4, 
        blocks: [
            "s_a_b:greendoublesteelblock", "s_a_b:doublesteelblockcamosky", "s_a_b:doublesteelblockcoloredparade", "s_a_b:pinkdoublesteelblock",
            "s_a_b:lightbluedoublesteelblock", "s_a_b:doublesteelblockpodzol", "s_a_b:doublesteelblockamt_7", "s_a_b:doublesteelblockcamodesert",
            "s_a_b:doublesteelblock", "s_a_b:doublesteelblockgrassbadlands", "s_a_b:doublesteelblockcamomesa", "s_a_b:doublesteelblockshipbottom",
            "s_a_b:doublesteelblockgrasssvanna", "s_a_b:cyandoublesteelblock", "s_a_b:doublesteelblockmycelium", "s_a_b:magentadoublesteelblock",
            "s_a_b:colonialdoublesteelblock", "s_a_b:doublesteelblockcamojungle", "s_a_b:doublesteelgrasssnowy", "s_a_b:doublesteelblockslate",
            "s_a_b:doublesteelblockgelb", "s_a_b:doublesteelblockpanzergrau", "s_a_b:orangedoublesteelblock", "s_a_b:browndoublesteelblock",
            "s_a_b:doublesteelblockbrightred", "s_a_b:doublesteelblockcamoplains", "s_a_b:macraggebluedoublesteelblock", "s_a_b:doublesteelblockgrass",
            "s_a_b:limedoublesteelblock", "s_a_b:doublesteelblocklightsky", "s_a_b:doublesteelblock_4bo", "s_a_b:doublesteelblockcamoswamp",
            "s_a_b:whitedoublesteelblock", "s_a_b:doublesteelblockgrassjungle", "s_a_b:doublesteelblockcolored_32", "s_a_b:doublesteelblockcolored_31",
            "s_a_b:olivedoublesteel", "s_a_b:doublesteelblockstone", "s_a_b:doublesteelblockcolored_33", "s_a_b:wardendoublesteelblock",
            "s_a_b:doublesteelblockdeepslate", "s_a_b:doublesteelblockgrasstaiga", "s_a_b:doublesteelblockcamotaiga", "s_a_b:doublesteelblockcamoforest",
            "s_a_b:reddoublesteelblock", "s_a_b:blackdoublesteelblock", "s_a_b:yellowdoublesteelblock", "s_a_b:doublesteelblockrotbraun",
            "s_a_b:doublesteelblockhazard", "s_a_b:bluedoublesteelblock", "s_a_b:graydoublesteelblock", "s_a_b:doublesteelblockcolored_29",
            "s_a_b:doublesteelblockgrassswamp", "s_a_b:doublesteelblockdirt", "s_a_b:purpledoublesteelblock", "s_a_b:doublesteelblockcamoreddesert",
            "s_a_b:lightgraydoublesteelblock", "s_a_b:doublesteelblockcamosnow", "s_a_b:doublesteelblockusagrey"
        ]
    },
    {
        tag: 'modpack:hard_armor',
        toughness: 32,
        hardness: 2,
        mass: 6,
        blocks: [
            "s_a_b:lightbluehardsteelblock", "s_a_b:hardsteelblockcamoforest", "s_a_b:hardsteelblockcamojungle", "s_a_b:colonialhardsteelblock",
            "s_a_b:hardsteelblockcolored_29", "s_a_b:hardsteelblockgrass", "s_a_b:hardsteelblockcamosky", "s_a_b:hardsteelblockcamodesert",
            "s_a_b:greenhardsteelblock", "s_a_b:hardsteelblockgelb", "s_a_b:wardenhardsteelblock", "s_a_b:hardsteelblockcamoreddesert",
            "s_a_b:hardsteelblockstone", "s_a_b:redhardsteelblock", "s_a_b:olivehardsteel", "s_a_b:yellowhardsteelblock",
            "s_a_b:hardsteelgrasssnowy", "s_a_b:cyanhardsteelblock", "s_a_b:limehardsteelblock", "s_a_b:bluehardsteelblock",
            "s_a_b:hardsteelblocklightsky", "s_a_b:hardsteelblockpodzol", "s_a_b:blackhardsteelblock", "s_a_b:hardsteelblockbrightred",
            "s_a_b:hardsteelblockcamomesa", "s_a_b:hardsteelblockgrasssvanna", "s_a_b:orange", "s_a_b:hardsteelblockcamotaiga",
            "s_a_b:magentahardsteelblock", "s_a_b:hardsteelblockshipbottom", "s_a_b:hardsteelblockgrasstaiga", "s_a_b:hardsteelblockslate",
            "s_a_b:macraggebluehardsteelblock", "s_a_b:hardsteelblockcamosnow", "s_a_b:hardsteelblockgrassswamp", "s_a_b:grayhardsteelblock",
            "s_a_b:hardsteelblockcoloredparade", "s_a_b:hardsteelblockrotbraun", "s_a_b:purplehardsteelblock", "s_a_b:brownhardsteelblock",
            "s_a_b:hardsteelblockdirt", "s_a_b:hardsteelblockhazard", "s_a_b:hardsteelblockgrassjungle", "s_a_b:hardsteelblockcamoswamp",
            "s_a_b:whitehardsteelblock", "s_a_b:hardsteelblockcamoplains", "s_a_b:pinkhardsteelblock", "s_a_b:hardsteelblock_4bo",
            "s_a_b:lightgrayhardsteelblock", "s_a_b:hardsteelblockgrassbadlands", "s_a_b:hardsteelblockmycelium", "s_a_b:hardsteelblockcolored_33",
            "s_a_b:hardsteelblockamt_7", "s_a_b:hardsteelblock", "s_a_b:hardsteelblockcolored_32", "s_a_b:hardsteelblockpanzergrau",
            "s_a_b:hardsteelblockcolored_31", "s_a_b:hardsteelblockdeepslate", "s_a_b:hardsteelblockusagrey"
        ]
    }
];

ServerEvents.tags('block', event => {
    event.remove('create:safe_nbt', 'simulated:steering_wheel');
    armorGroups.forEach(group => {
        event.add(group.tag, group.blocks);
    });
});

ServerEvents.generateData('after_mods', event => {
    armorGroups.forEach(group => {
        
        group.blocks.forEach(blockId => {
            let [mod, name] = blockId.split(':');
            
            event.json(`s_a_b:block_armor/${name}`, {
                block: blockId,
                toughness: group.toughness,
                hardness: group.hardness
            });
        });

        if (group.mass) {
            let tagName = group.tag.split(':')[1]; 
            
            event.json(`sable:physics_block_properties/${tagName}`, {
                selector: `#${group.tag}`,
                priority: 1001,
                properties: {
                    "sable:mass": group.mass
                }
            });
        }
    });
});
