ServerEvents.recipes(e => {
  e.remove({ id: "cartographers_compass:cartographers_compass" });

  e.shaped("cartographers_compass:cartographers_compass", ["ABA", "CDC", "EFE"], {
    A: "minecraft:cobweb",
    B: "minecraft:redstone_block",
    C: "minecraft:deepslate_bricks",
    D: "minecraft:compass",
    E: "minecraft:stone_bricks",
    F: "minecraft:cracked_stone_bricks",
  });
});
