ServerEvents.recipes(e => {
    e.remove({ id: "moreartifacts:molten_quiver"});
    e.remove({ id: "moreartifacts:envenomed_quiver"});
    e.remove({ id: "moreartifacts:ankh_shield"});
    e.remove({ id: "moreartifacts:ankh_charm"});
    e.remove({ id: "moreartifacts:obsidian_shield"});


  e.shaped("confluence:molten_quiver", ["ABC", "BEB", "DBA"], {
    A: "minecraft:netherite_scrap",
    B: "minecraft:magma_cream",
    C: "minecraft:blaze_rod",
    D: "moreartifacts:shadow_dust",
    E: "confluence:magic_quiver"
  });

  e.shaped("moreartifacts:envenomed_quiver", ["ABC", "DGD", "EFA"], {
    A: "minecraft:coal",
    B: "minecraft:wither_skeleton_skull",
    C: "minecraft:slime_ball",
    D: "minecraft:fermented_spider_eye",
    E: "moreartifacts:shadow_dust",
    F: "minecraft:wither_rose",
    G: "confluence:magic_quiver"
  });

  e.remove({ id: "moreartifacts:fire_stone" });
  e.remove({ id: "moreartifacts:ice_stone" });
  e.remove({ id: "moreartifacts:high_jumpers" });
  e.remove({ id: "moreartifacts:enderian_treads" });
  e.remove({ id: "moreartifacts:lucky_emerald_ring" });
  e.remove({ id: "moreartifacts:sculk_lens" });
  e.remove({ id: "moreartifacts:venom_amulet" });
  e.remove({ id: "moreartifacts:decay_amulet" });

  e.shaped("moreartifacts:fire_stone", ["CBC", "BAB", "CBC"], {
    A: "artifacts:flame_pendant",
    B: "minecraft:blaze_rod",
    C: "moreartifacts:shadow_dust"
  });

  e.shaped("moreartifacts:ice_stone", ["CBC", "BAB", "CBC"], {
    A: "artifacts:snowshoes",
    B: "minecraft:blue_ice",
    C: "moreartifacts:shadow_dust"
  });

  e.shaped("moreartifacts:high_jumpers", ["B B", "ADA", "C C"], {
    A: "artifacts:bunny_hoppers",
    B: "minecraft:feather",
    C: "minecraft:slime_block",
    D: "moreartifacts:balloon"
  });

  e.shaped("moreartifacts:enderian_treads", ["BCB", "ADA", "BEB"], {
    A: "minecraft:ender_pearl",
    B: "minecraft:dragon_breath",
    C: "moreartifacts:shadow_dust",
    D: "moreartifacts:leather_treads",
    E: "artifacts:chorus_totem"
  });

  e.shaped("moreartifacts:lucky_emerald_ring", ["AB ", "BCB", " B "], {
    A: "minecraft:nether_star",
    B: "minecraft:emerald_block",
    C: "artifacts:lucky_scarf"
  });

  e.shaped("moreartifacts:sculk_lens", ["ABA", "BCB", "ABA"], {
    A: "minecraft:echo_shard",
    B: "minecraft:sculk",
    C: "artifacts:night_vision_goggles"
  });

  e.shaped("moreartifacts:venom_amulet", [" B ", "ADA", " C "], {
    A: "minecraft:string",
    B: "minecraft:spider_eye",
    C: "minecraft:slime_ball",
    D: "artifacts:thorn_pendant"
  });

  e.shaped("moreartifacts:decay_amulet", [" B ", "ADA", " C "], {
    A: "minecraft:string",
    B: "minecraft:wither_skeleton_skull",
    C: "minecraft:coal",
    D: "artifacts:thorn_pendant"
  });

});
