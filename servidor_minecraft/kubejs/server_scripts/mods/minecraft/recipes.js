ServerEvents.recipes(e => {
  e.remove({ id: "composite_material:reinforced_deepslate" });
  e.remove({ id: "quark:building/crafting/oak_ladder" });
  
  e.shaped("minecraft:verdant_froglight", ["ABA", "BCB", "ABA"], {
    A: "minecraft:slime_ball",
    B: "minecraft:slime_block",
    C: "minecraft:glowstone",
  });

  e.shaped("minecraft:ochre_froglight", ["ABA", "BCB", "ABA"], {
    A: "minecraft:magma_cream",
    B: "minecraft:magma_block",
    C: "minecraft:glowstone",
  });

  e.shaped("minecraft:pearlescent_froglight", ["ABA", "BCB", "ABA"], {
    A: "ae2:fluix_pearl",
    B: "minecraft:ender_pearl",
    C: "minecraft:glowstone",
  });

  e.shaped("6x minecraft:ladder", ["A A", "ABA", "A A"], {
    A: "#forge:rods/wooden",
    B: "#minecraft:planks"
  });

  e.shaped("4x minecraft:reinforced_deepslate", ["ABA", "CDC", "ABA"], {
    A: "composite_material:warden_hand",
    B: "minecraft:deepslate_bricks",
    C: "terramity:warden_soul",
    D: "somemoreblocks:deepslate_pillar",
  });

  [
    ["stone_brick_from_stonecutting", "stone_brick", "minecraft:stone"],
    ["stone_brick_from_cobblestone_stonecutting", "stone_brick", "minecraft:cobblestone"],
    ["deepslate_brick_from_stonecutting", "deepslate_brick", "minecraft:deepslate"],
    ["deepslate_brick_from_cobbleslate_stonecutting", "deepslate_brick", "minecraft:cobbled_deepslate"],
    ["deepslate_tile_from_stonecutting", "deepslate_tile", "minecraft:deepslate"],
    ["deepslate_tile_from_cobbleslate_stonecutting", "deepslate_tile", "minecraft:cobbled_deepslate"],
    ["end_stone_brick_from_stonecutting", "end_stone_brick", "minecraft:end_stone"],
    ["prismarine_brick_from_stonecutting", "prismarine_brick", "minecraft:prismarine"],
    ["blackstone_brick_from_stonecutting", "blackstone_brick", "minecraft:polished_blackstone"],
  ].forEach(([id, brick, source]) => {
    e.remove({ id: "immersive_weathering:" + id });
    e.stonecutting("4x immersive_weathering:" + brick, source);
  });

});
