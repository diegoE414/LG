ServerEvents.recipes(e => {
  e.remove({ id: "lethality:nightmare_sword" });
  e.remove({ id: "lethality:gamblers_blade" });
  e.remove({ id: "lethality:midas_touch" });
  e.remove({ id: "lethality:horseless_headless_horsemanns_headtaker" });
  e.remove({ id: "lethality:broken_biome_blade" });

  e.shaped("lethality:midas_touch", ["AAB", "CDA", "ECA"], {
    A: "minecraft:gold_block",
    B: "terramity:fateful_coin",
    C: "terramity:topaz_block",
    D: "brutality:jackpot",
    E: "terramity:duskrok_greatsword",
  });

  e.shaped("lethality:gamblers_blade", ["ABC", "DEB", "FGH"], {
    A: "terramity:lucky_dice",
    B: "lethality:real_knife",
    C: "terramity:die_of_revival",
    D: "terramity:nullifying_dice",
    E: "brutality:target_cube",
    F: "lethality:midas_touch",
    G: "terramity:weighted_die",
    H: "terramity:devils_dice",
  });

  e.shaped("lethality:nightmare_sword", ["AEC", "BCF", "DBA"], {
    A: "minecraft:bedrock",
    B: "terramity:exodium_block",
    C: "lethality:annihilation_alloy",
    D: "terramity:sword_of_the_imprisoned",
    E: "lethality:devils_devastation",
    F: "lethality:defiled_greatsword"
  });

  e.shaped("lethality:horseless_headless_horsemanns_headtaker", ["AAB", "AC ", "D  "], {
    A: "terramity:hellspec_alloy",
    B: "terramity:iridium_block",
    C: "terramity:iridium_axe",
    D: "minecraft:stick",
  });

  e.shaped("lethality:broken_biome_blade", ["184", "5 7", "263"], {
    1: "terramity:topaz_sword",
    2: "terramity:ruby_sword",
    3: "terramity:sapphire_sword",
    4: "terramity:onyx_sword",
    5: "terramity:sapphire",
    6: "terramity:ruby",
    7: "terramity:topaz",
    8: "terramity:onyx",
  });
});
