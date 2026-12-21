ServerEvents.recipes(e => {
  e.remove({ id: "mekanism:portable_qio_dashboard" });
  e.remove({ id: "mekanism:qio_redstone_adapter" });
  e.remove({ id: "mekanism:qio_importer" });
  e.remove({ id: "mekanism:qio_exporter" });
  e.remove({ id: "mekanism:qio_dashboard" });
  e.remove({ id: "mekanism:qio_drive_array" });
  e.remove({ id: "mekanism:qio_drive_base" });

  e.shaped("mekanism:portable_qio_dashboard", ["AAA", "ABA", "ACA"], {
    A: "evolvedmekanism:overclocked_control_circuit",
    B: "mekanism:qio_dashboard",
    C: "mekanism:teleportation_core"
  });

  e.shaped("mekanism:qio_redstone_adapter", ["ACA", "EBE", "ADA"], {
    A: "evolvedmekanism:overclocked_control_circuit",
    B: "minecraft:redstone",
    C: "minecraft:redstone_torch",
    D: "mekanism:teleportation_core",
    E: "mekanism:ultimate_control_circuit"
  });

  e.shaped("mekanism:qio_importer", ["CDC", "AEA", " B "], {
    A: "evolvedmekanism:overclocked_control_circuit",
    B: "minecraft:sticky_piston",
    C: "thermal:lead_ingot",
    D: "mekanism:teleportation_core",
    E: "mekanism:ultimate_control_circuit"
  });

  e.shaped("mekanism:qio_exporter", ["CDC", "AEA", " B "], {
    A: "evolvedmekanism:overclocked_control_circuit",
    B: "minecraft:piston",
    C: "thermal:lead_ingot",
    D: "mekanism:teleportation_core",
    E: "mekanism:ultimate_control_circuit"
  });

  e.shaped("mekanism:qio_dashboard", ["CAC", "ABA", "CDC"], {
    A: "evolvedmekanism:overclocked_control_circuit",
    B: "minecraft:glass_pane",
    C: "thermal:lead_ingot",
    D: "mekanism:teleportation_core"
  });

  e.shaped("mekanism:qio_drive_array", ["ABA", "EDE", "ACA"], {
    A: "evolvedmekanism:overclocked_control_circuit",
    B: "minecraft:glass_pane",
    C: "mekanism:teleportation_core",
    D: "mekanism:personal_chest",
    E: "mekanism:ultimate_control_circuit"
  });

  e.shaped("mekanism:qio_drive_base", ["BCB", "CAC", "BCB"], {
    A: "evolvedmekanism:overclocked_control_circuit",
    B: "thermal:lead_ingot",
    C: "mekanism:ultimate_control_circuit"
  });
});
