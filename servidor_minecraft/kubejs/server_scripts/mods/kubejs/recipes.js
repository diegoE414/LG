ServerEvents.recipes(e => {
  e.shapeless("linggango_tweaks:blazerod_block", "9x minecraft:blaze_rod");

  e.shaped("linggango_tweaks:broken_cube_piece_1", ["ABC", "DEF", "GBH"], {
    A: "bloodmagic:basemonstersoul_steadfast",
    B: "goety:dark_ingot",
    C: "enigmaticlegacy:angel_blessing",
    D: "armageddon_mod:shadowed_ingot",
    E: "enigmaticaddons:etherium_core",
    F: "enigmaticlegacy:eye_of_nebula",
    G: "bloodmagic:basemonstersoul_destructive",
    H: "enigmaticlegacy:void_pearl",
  });

  e.shaped("linggango_tweaks:broken_cube_piece_2", ["ABC", "DEF", "GBH"], {
    A: "enigmaticlegacy:golem_heart",
    B: "goety:dark_ingot",
    C: "bloodmagic:basemonstersoul_corrosive",
    D: "enigmaticlegacy:ocean_stone",
    E: "enigmaticaddons:etherium_core",
    F: "armageddon_mod:shadowed_ingot",
    G: "enigmaticlegacy:blazing_core",
    H: "bloodmagic:basemonstersoul",
  });

  e.shaped("linggango_tweaks:mana_crystal", ["ABC", "DEF", "GHI"], {
    A: "irons_spellbooks:fire_rune",
    B: "irons_spellbooks:protection_rune",
    C: "irons_spellbooks:ice_rune",
    D: "irons_spellbooks:arcane_rune",
    E: "irons_spellbooks:upgrade_orb",
    F: "irons_spellbooks:evocation_rune",
    G: "irons_spellbooks:holy_rune",
    H: "irons_spellbooks:lightning_rune",
    I: "irons_spellbooks:blood_rune",
  });

  e.shaped("linggango_tweaks:mana_capacity_crystal", ["CDC", "CBC", "AAA"], {
    A: "irons_spellbooks:arcane_ingot",
    B: "irons_spellbooks:divine_pearl",
    C: "minecraft:amethyst_shard",
    D: "irons_spellbooks:epic_ink",
  });

   e.shaped("linggango_tweaks:mana_regeneration_crystal", ["ABA", "ACA", "ADA"], {
    A: "irons_spellbooks:hogskin",
    B: "irons_spellbooks:cast_time_ring",
    C: "terramity:crystal_heart",
    D: "fromtheshadows:crystallized_blood",
  });

  e.shaped(
    Item.of('linggango_tweaks:shard_of_compressed_mana'),
    [
        'ABC',
        'DEF',
        'GHG'
    ],
    {
        G: 'adamsarsplus:elemental_soul',
        D: 'bloodmagic:archmagebloodorb',
        A: 'adamsarsplus:void_soul',
        E: 'linggango_tweaks:fading_shard_of_compressed_mana',
        H: 'linggango_tweaks:mana_crystal',
        C: 'traveloptics:last_glow',
        F: 'traveloptics:cradle_of_will',
        B: 'armageddon_mod:ender_dragon_lore_scroll'
    }
)
});
