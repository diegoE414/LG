ServerEvents.recipes(e => {
  e.remove({ id: "terramity:die_of_revival_recipe" });
  e.remove({ id: "terramity:forbidden_chalice_recipe" });
  e.remove({ id: "terramity:divergency_gauntlet_recipe" });
  e.remove({ id: "terramity:cthonic_curse_bracelets_recipe" });
  e.remove({ id: "terramity:focus_scarf_recipe" });
  e.remove({ id: "terramity:daemonium_glass_ring_recipe"});
  e.remove({ id: "terramity:spring_recipe"});

  e.shapeless("terramity:guardians_hand", ["4x brutality:trial_guardian_hands"]);

  e.shaped("terramity:pocket_universe", [" A ", "BCD", "EFG"], {
    A: "brutality:the_clock_of_frozen_time",
    B: "brutality:sundered_clock",
    C: "linggango_tweaks:linggangoonium_ingot",
    D: "brutality:rampage_clock",
    E: "brutality:timekeepers_clock",
    F: "minecraft:clock",
    G: "brutality:shattered_clock",
  });

  e.shaped("terramity:black_matter", ["ABA", "BCB", "ABA"], {
    A: "terramity:chthonic_crystal",
    B: "terramity:decayed_bedrock_dust",
    C: "terramity:warden_soul",
  });

  e.shaped("3x terramity:fairy_dust", ["ABA", "BCB", "ABA"], {
    A: "minecraft:pink_dye",
    B: "minecraft:glowstone_dust",
    C: "terramity:fairy_dust",
  });

  e.shaped("terramity:chronoseraph_clock", ["ABA", "CDC", "CEC"], {
    A: "armageddon_mod:helionite_ingot",
    B: "armageddon_mod:solar_obelisk",
    C: "terramity:opaline_moonstone",
    D: "brutality:the_clock_of_frozen_time",
    E: "goety:night_beacon",
  });

  e.shaped("terramity:yoru", [" AA", " BA", "C  "], {
    A: "minecraft:wither_rose",
    B: "terramity:excalibur",
    C: "armageddon_mod:gemwoven_fragment"
  });

});

ServerEvents.recipes(e => {
  e.remove({ id: "terramity:basic_pistol_recipe" });
  e.remove({ id: "terramity:basic_rifle_recipe" });
  e.remove({ id: "terramity:advanced_gun_parts_recipe" });
  e.remove({ id: "terramity:steel_shell_recipe" });

  e.shaped("terramity:basic_pistol", [" AB", "ACA", "BA "], {
    A: "minecraft:diamond",
    B: "create:brass_ingot",
    C: "terramity:flintlock_pistol",
  });

  e.shaped("terramity:basic_rifle", [" AB", "ACA", "BA "], {
    A: "minecraft:netherite_scrap",
    B: "create:precision_mechanism",
    C: "terramity:basic_pistol",
  });

  e.shapeless("terramity:advanced_gun_parts", [
    "5x terramity:daemonium_chunk",
    "2x create:sturdy_sheet",
    "2x minecraft:netherite_scrap",
  ]).id("linggango:terramity/advanced_gun_parts");

  e.shaped("terramity:steel_shell", ["AAA", "BBB"], {
    A: "create:iron_sheet",
    B: "minecraft:scute",
  });

  e.recipes.create.compacting("24x terramity:copper_round", [
    "minecraft:copper_ingot",
    "minecraft:gunpowder",
    "minecraft:iron_nugget",
  ]);

  e.recipes.create.compacting("24x terramity:gold_round", [
    "minecraft:gold_ingot",
    "minecraft:gunpowder",
    "minecraft:copper_ingot",
  ]);

  e.recipes.create.compacting("24x terramity:iridium_round", [
    "3x terramity:iridium_chunk",
    "minecraft:gunpowder",
    "minecraft:iron_ingot",
  ]);
});
