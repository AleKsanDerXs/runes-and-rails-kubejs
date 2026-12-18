BlockEvents.modification(event => {
    const sab_1 = [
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
    ];

    const sab_2 = [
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
    ];

    sab_1.forEach(blockId => {
        event.modify(blockId, block => {
            block.explosionResistance = 31.0;
        });
    });

    sab_2.forEach(blockId => {
        event.modify(blockId, block => {
            block.explosionResistance = 31.825;
        });
    });
});