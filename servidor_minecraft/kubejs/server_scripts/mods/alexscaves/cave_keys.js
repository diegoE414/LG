ServerEvents.recipes(e => {
  e.remove({ id: "alex_caves_dimensions:cave_keys" });

  [
    "magnetic_caves",
    "primordial_caves",
    "toxic_caves",
    "abyssal_chasm",
    "forlorn_hollows",
    "candy_cavity",
  ].forEach(cave => {
    e.shaped(`alex_caves_dimensions:${cave}_key`, ["BPB", "PCP", "BPB"], {
      B: "minecraft:blaze_powder",
      P: "minecraft:ender_pearl",
      C: Item.of("alexscaves:cave_codex", `{CaveBiome:"alexscaves:${cave}"}`).weakNBT(),
    }).id(`kubejs:cave_key/${cave}`);
  });
});
