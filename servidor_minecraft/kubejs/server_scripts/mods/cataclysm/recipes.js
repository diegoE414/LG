ServerEvents.recipes(e => {
  e.remove({ id: "cataclysm:ancient_spear" });

  e.shaped("cataclysm:ancient_spear", [" AC", " BA", "A  "], {
    A: "cataclysm:ancient_metal_ingot",
    B: "cataclysm:ancient_metal_block",
    C: "cataclysm:sandstorm_in_a_bottle",
  });

  e.remove({ id: "cataclysm:belt_of_beginner" });

  e.shaped("cataclysm:belt_of_beginner", ["ILI"], {
    I: "cataclysm:ignitium_ingot",
    L: "minecraft:leather",
  });

});
