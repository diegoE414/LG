ServerEvents.recipes(e => {
  e.shaped("ae2:certus_quartz_crystal", ["   ", "   ", "AB "], {
    A: "minecraft:quartz",
    B: "minecraft:light_blue_dye",
  });

  e.shaped(
    Item.of('ae2things:disk_drive_64k'),
    [
        'ABA',
        'BCB',
        'DED'
    ],
    {
        C: 'ae2:cell_component_64k',
        D: 'minecraft:netherite_ingot',
        E: 'minecraft:nether_star',
        A: 'ae2:quartz_glass',
        B: 'ae2:quantum_entangled_singularity'
    }
)

e.shaped(
    Item.of('ae2things:disk_drive_256k'),
    [
        'ABA',
        'BCB',
        'DED'
    ],
    {
        C: 'ae2:cell_component_256k',
        D: 'minecraft:netherite_ingot',
        E: 'minecraft:nether_star',
        A: 'ae2:quartz_glass',
        B: 'ae2:quantum_entangled_singularity'
    }
)

e.shaped(
    Item.of('ae2things:disk_housing'),
    [
        'ABA',
        'B B',
        'CDC'
    ],
    {
        C: 'minecraft:netherite_ingot',
        D: 'minecraft:nether_star',
        A: 'ae2:quartz_glass',
        B: 'ae2:quantum_entangled_singularity'
    }
)

e.shaped(
    Item.of('ae2things:disk_drive_1k'),
    [
        'ABA',
        'BCB',
        'DED'
    ],
    {
        D: 'minecraft:netherite_ingot',
        E: 'minecraft:nether_star',
        A: 'ae2:quartz_glass',
        B: 'ae2:quantum_entangled_singularity',
        C: 'ae2:cell_component_1k'
    }
)

e.shaped(
    Item.of('ae2things:disk_drive_4k'),
    [
        'ABA',
        'BCB',
        'DED'
    ],
    {
        D: 'minecraft:netherite_ingot',
        E: 'minecraft:nether_star',
        A: 'ae2:quartz_glass',
        B: 'ae2:quantum_entangled_singularity',
        C: 'ae2:cell_component_4k'
    }
)

e.shaped(
    Item.of('ae2things:disk_drive_16k'),
    [
        'ABA',
        'BCB',
        'DED'
    ],
    {
        D: 'minecraft:netherite_ingot',
        E: 'minecraft:nether_star',
        A: 'ae2:quartz_glass',
        B: 'ae2:quantum_entangled_singularity',
        C: 'ae2:cell_component_16k'
    }
)
});
