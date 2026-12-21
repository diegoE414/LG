ServerEvents.recipes(e => {
  e.remove({ id: "waystones:warp_dust" });
  e.remove({ id: "waystones:warp_stone" });

  e.shaped("waystones:warp_dust", ["ABA", "BCB", "ABA"], {
    A: "minecraft:amethyst_shard",
    B: "terramity:fairy_dust",
    C: "minecraft:ender_pearl",
  });

  e.shaped("waystones:warp_stone", ["DPD", "PEP", "DPD"], {
    D: "waystones:warp_dust",
    P: "minecraft:ender_pearl",
    E: "minecraft:ender_eye",
  }).id("kubejs:waystones/warp_stone_crafting");

  e.recipes.create
    .mixing("waystones:warp_stone", [
      "2x waystones:warp_dust",
      "2x minecraft:ender_pearl",
      "minecraft:amethyst_shard",
    ])
    .heated()
    .id("kubejs:waystones/warp_stone_mixing");
});
