ServerEvents.tags("item", e => { // tags for compatibility!
  const pickTiers = {
    "": ["mekanismtools:refined_obsidian_pickaxe"],
    "terramity:plus_one_tier": ["composite_material:allay_steel_pickaxe", "deeperdarker:warden_pickaxe", "enigmaticlegacy:etherium_pickaxe"],
    "terramity:plus_two_tier": ["composite_material:echoium_pickaxe", "evolvedmekanism:better_gold_pickaxe", "cataclysm:void_forge", "armageddon_mod:elvenite_pickaxe", "armageddon_mod:elvenite_paxel"],
    "terramity:plus_three_tier": ["armageddon_mod:voiderite_pickaxe", "armageddon_mod:voiderite_paxel", "evolvedmekanism:plaslitherite_pickaxe", "armageddon_mod:bloody_pickaxe", "armageddon_mod:bloody_paxel", "composite_material:etherite_pickaxe", "composite_material:primitive_pickaxe", "armageddon_mod:helionite_pickaxe", "armageddon_mod:helionite_paxel", "armageddon_mod:hollow_pickaxe", "armageddon_mod:the_hungery_pickaxe"],
  };
  const pickLadder = ["terramity:netherite_tier", "terramity:plus_one_tier", "terramity:plus_two_tier", "terramity:plus_three_tier"];
  Object.keys(pickTiers).forEach(tier => {
    const picks = pickTiers[tier];
    e.add("minecraft:tools", picks);
    e.add("forge:tools/pickaxes", picks);
    if (tier) pickLadder.slice(0, pickLadder.indexOf(tier) + 1).forEach(t => e.add(t, picks));
  });

  e.remove("forge:dusts/netherite", "mekanism:dust_netherite");

  e.add("c:tools/spear", [
    "cnb:cactem_spear",
    "cataclysm:coral_spear",
    "cataclysm:astrape",
    "cataclysm:ancient_spear",
    "bosses_of_mass_destruction:earthdive_spear",
    "armageddon_mod:spear_of_longinus",
    "armageddon_mod:lament_of_khyros",
    "armageddon_mod:sanguir",
    "armageddon_mod:hellforged_bident",
    "mowziesmobs:spear",
    "brutality:gungnir",
    "enigmaticaddons:astral_spear",
    "animus:spear_iron",
    "animus:spear_diamond",
    "animus:spear_bound",
    "animus:spear_sentient",
    "alexscaves:limestone_spear",
    "alexscaves:extinction_spear",
  ]);

  e.add("c:tools/melee_weapons", [
    "alexsmobs:tendon_whip",
    "animus:spear_iron",
    "animus:spear_diamond",
    "animus:spear_bound",
    "animus:spear_sentient",
    "animus:hand_of_death",
    "armageddon_mod:iron_colossus_arm",
    "born_in_chaos_v1:wood_splitter_axe",
//    "brutality:tsukuyomi",
//    "brutality:amaterasu",
    "brutality:prismatic_greatsword",
    "cataclysm:void_forge",
    "cataclysm:infernal_forge",
//    "cataclysm:zweiender",
//    "cataclysm:final_fractal",
//    "cnb:cinder_sword_1",
//    "cnb:cinder_sword_2",
//    "cnb:cinder_sword_3",
//    "cnb:cinder_sword_4",
    "composite_material:abyss_blade",
    "composite_material:dungeon_sword_reinforced",
    "composite_material:etherite_sword_reinforced",
    "composite_material:echoium_sword_reinforced",
    "dungeonsdelight:stained_cleaver",
    "dungeonsdelight:stained_knife",
    "enigmaticlegacy:the_infinitum",
    "enigmaticlegacy:ender_slayer",
    "enigmaticlegacy:eldritch_pan",
    "goety:dark_scythe",
    "goety:dark_metal_scythe",
    "goety:death_scythe",
    "goety:fanged_dagger",
    "goety:hungry_dagger",
    "lethality:wooden_bafs",
    "lethality:stone_bafs",
    "lethality:iron_bafs",
    "lethality:golden_bafs",
    "lethality:diamond_bafs",
    "lethality:netherite_bafs",
    "lethality:topaz_bafs",
    "lethality:ruby_bafs",
    "lethality:sapphire_bafs",
    "lethality:onyx_bafs",
    "lethality:dimlite_bafs",
    "lethality:virentium_bafs",
    "lethality:cosmilite_bafs",
    "lethality:iridium_bafs",
    "lethality:void_bafs",
    "lethality:hellspec_bafs",
    "lethality:conductite_bafpb",
    "lethality:nyxium_bafs",
    "lethality:reverium_bafs",
    "lethality:exodium_bafs",
    "lethality:exodium_bafs",
    "mekaweapons:mekatana",
    "mythsandlegends:gargoyle_axe",
    "brutality:spatula",
    "brutality:the_golden_spatula",
    "brutality:iron_knife",
    "brutality:gold_knife",
    "brutality:diamond_knife",
    "brutality:void_knife",
    "brutality:meloncholy",
    "brutality:apple_core",
  ])
});

ServerEvents.tags("block", e => {
  e.remove("minecraft:needs_iron_tool", ["create:zinc_ore", "create:deepslate_zinc_ore"]);

  e.add("minecraft:needs_stone_tool", [
    "create:zinc_ore",
    "create:deepslate_zinc_ore",
  ]);

  e.add("goety:prisoner_mineable", [
  "terramity:decayed_black_matter_ore",
  "terramity:bedrock_black_matter_ore",
  "terramity:igneo_ruby_ore",
  "terramity:nether_ruby_ore",
  "terramity:sapphire_ore",
  "terramity:deepslate_sapphire_ore",
  "terramity:topaz_ore",
  "terramity:deepslate_topaz_ore",
  "terramity:end_onyx_ore",
  "terramity:deepslate_iridescent_ore",
  "terramity:daemonium_ore",
  "terramity:deepslate_dimlite_ore",
  "terramity:gaianite_cluster_ore",
  "terramity:deepslate_iridium_ore",
  "terramity:nether_iridium_ore",
  "terramity:end_iridium_ore",
  "terramity:profaned_ore",
  "terramity:stellar_remnant",
  "saintsdragons:deepslate_worldroot_ore",
  "lethality:nihilite_ore",
  "legendary_monsters:enderitium_ore",
  "create_new_age:thorium_ore",
  "enigmaticdelicacy:etherium_ore",
  "armageddon_mod:elvenite_ore",
  "armageddon_mod:voiderite_ore",
  "armageddon_mod:bloody_ore",
]);


});
