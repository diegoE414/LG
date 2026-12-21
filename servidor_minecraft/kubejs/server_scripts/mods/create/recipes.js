ServerEvents.recipes(e => {
  e.remove({ id: "create:crafting/kinetics/cogwheel" });
  e.remove({ id: "create:crafting/kinetics/large_cogwheel" });
  e.remove({ id: "celestisynth:keres" });

  e.shaped("create:cogwheel", [" A ", "ABA", " A "], {
    A: "#minecraft:planks",
    B: "create:shaft",
  });

  e.recipes.create.crushing(
    [
      "2x minecraft:cobblestone",
      "minecraft:redstone",
      Item.of("minecraft:redstone").withChance(0.5),
    ],
    "minecraft:redstone_ore"
  );

  e.recipes.create.crushing(
    ["2x create:iron_sheet", Item.of("minecraft:coal").withChance(0.5)],
    "minecraft:iron_ingot"
  );

  e.recipes.create.crushing(
    [
      "immersiveengineering:plate_iron",
      Item.of("2x minecraft:iron_nugget").withChance(0.2),
    ],
    "create:iron_sheet"
  );

  e.recipes.create.crushing(
    [
      "enigmaticaddons:earth_heart_fragment",
      Item.of("enigmaticaddons:earth_heart_fragment").withChance(0.2),
    ],
    "enigmaticdice:enigmatic_die"
  );

  e.recipes.create.crushing(
    ["4x minecraft:paper", Item.of("brutality:paper_cut").withChance(0.01)],
    "#minecraft:logs"
  );

  e.recipes.create
    .mixing("composite_material:obsidian_steel_ingot", [
      "2x minecraft:obsidian",
      "2x minecraft:iron_ingot",
      "minecraft:quartz",
    ])
    .heated();

  e.recipes.create.pressing("linggango_tweaks:dark_metal_sheet", [
    "born_in_chaos_v1:dark_metal_ingot",
  ]);



  e.recipes.create
    .compacting("born_in_chaos_v1:armor_plate_from_dark_metal", [
      "5x linggango_tweaks:dark_metal_sheet",
      "4x born_in_chaos_v1:monster_skin",
    ])
    .heated();

  e.recipes.create.mechanical_crafting(
    "celestisynth:keres",
    ["ABCD", "EFGH", "IJKG", "LKJF"],
    {
      A: "celestisynth:frostbound",
      B: "celestisynth:rainfall_serenity",
      C: "celestisynth:solaris",
      D: "celestisynth:aquaflora",
      E: "celestisynth:breezebreaker",
      F: "celestisynth:crimson_piece",
      G: "armageddon_mod:shadowed_ingot",
      H: "goety_revelation:apocalyptium_ingot",
      I: "celestisynth:poltergeist",
      J: "terramity:chthonic_crystal_block",
      K: "born_in_chaos_v1:lifestealer_bone",
      L: "celestisynth:crescentia",
    }
  );

  e.recipes.create
    .mixing("artifacts:eternal_steak", [
      "50x minecraft:beef",
      "3x minecraft:nether_star",
    ])
    .superheated();

  e.recipes.create.deploying("create:large_cogwheel", [
    "create:cogwheel",
    "#minecraft:wooden_buttons",
  ]);

  e.recipes.create.mechanical_crafting(
    "linggango_tweaks:fartinium_ingot",
    ["ABBC", "DEFD", "DEFD", "GHHI"],
    {
      A: "armageddon_mod:frog_leg",
      B: "brutality:extra_virgin_olive_oil_charm",
      C: "armageddon_mod:glowbug_lantern",
      D: "brutality:extra_virgin_olive_oil_charm",
      E: "experienceobelisk:experience_jelly",
      F: "minecraft:slime_block",
      G: "armageddon_mod:arion_heart",
      H: "brutality:extra_virgin_olive_oil_charm",
      I: "armageddon_mod:poisonous_hand",
    }
  );

  e.recipes.create
    .mixing("create:creative_blaze_cake", [
      "60x create:blaze_cake",
      "linggango_tweaks:linggangoonium_ingot",
    ])
    .superheated();

  e.recipes.create.mechanical_crafting(
    "create:creative_motor",
    ["ABAB", "ABAB", "ABAB", "ABAC"],
    {
      A: "create_new_age:advanced_motor_extension",
      B: "create_new_age:reinforced_motor",
      C: "linggango_tweaks:linggangoonium_ingot",
    }
  );

  e.recipes.create.mechanical_crafting(
    "create:handheld_worldshaper",
    ["AAAA", "BBBB", "CCCC", "DDDE"],
    {
      A: "orbital_railgun:orbital_railgun",
      B: "terramity:stairway_to_heaven",
      C: "terramity:anti_material_rifle",
      D: "terramity:olympus",
      E: "linggango_tweaks:linggangoonium_ingot",
    }
  );

  e.recipes.create
    .compacting("ad_astra:steel_plate", [
      "#forge:ingots/steel"
    ])
    .heated();
});

ServerEvents.recipes(e => {
  const c = e.recipes.create;
  const DEAD_CORALS = Ingredient.of([
    "minecraft:dead_tube_coral_block", "minecraft:dead_tube_coral", "minecraft:dead_tube_coral_fan",
    "minecraft:dead_brain_coral_block", "minecraft:dead_brain_coral", "minecraft:dead_brain_coral_fan",
    "minecraft:dead_bubble_coral_block", "minecraft:dead_bubble_coral", "minecraft:dead_bubble_coral_fan",
    "minecraft:dead_fire_coral_block", "minecraft:dead_fire_coral", "minecraft:dead_fire_coral_fan",
    "minecraft:dead_horn_coral_block", "minecraft:dead_horn_coral", "minecraft:dead_horn_coral_fan",
  ]);
  const CORALS = Ingredient.of([
    "minecraft:tube_coral_block", "minecraft:tube_coral", "minecraft:tube_coral_fan",
    "minecraft:brain_coral_block", "minecraft:brain_coral", "minecraft:brain_coral_fan",
    "minecraft:bubble_coral_block", "minecraft:bubble_coral", "minecraft:bubble_coral_fan",
    "minecraft:fire_coral_block", "minecraft:fire_coral", "minecraft:fire_coral_fan",
    "minecraft:horn_coral_block", "minecraft:horn_coral", "minecraft:horn_coral_fan",
  ]);

  c.crushing(["2x minecraft:brown_mushroom", Item.of("minecraft:brown_mushroom").withChance(0.75), Item.of("minecraft:red_mushroom").withChance(0.05)], "minecraft:brown_mushroom_block").processingTime(350);
  c.crushing(["2x minecraft:red_mushroom", Item.of("minecraft:red_mushroom").withChance(0.75), Item.of("minecraft:brown_mushroom").withChance(0.05)], "minecraft:red_mushroom_block").processingTime(350);
  c.crushing(["create:powdered_obsidian", Item.of("create:powdered_obsidian").withChance(0.5), Item.of("minecraft:amethyst_shard").withChance(0.375)], "minecraft:crying_obsidian").processingTime(500);
  c.crushing(["3x minecraft:bone_meal", Item.of("3x minecraft:bone_meal").withChance(0.25)], DEAD_CORALS).processingTime(250);
  c.crushing(["minecraft:red_sand", Item.of("minecraft:nautilus_shell").withChance(0.01)], "minecraft:red_sandstone").processingTime(150);
  c.crushing([Item.of("minecraft:glowstone_dust").withChance(0.125)], "minecraft:soul_sand").processingTime(125);
  c.crushing([Item.of("minecraft:blaze_powder").withChance(0.125)], "create:scoria").processingTime(125);
  c.crushing([Item.of("minecraft:quartz").withChance(0.125), Item.of("minecraft:lapis_lazuli").withChance(0.08)], "create:limestone").processingTime(250);
  c.crushing(["minecraft:nether_brick", Item.of("minecraft:nether_brick").withChance(0.25), Item.of("minecraft:netherite_scrap").withChance(0.005)], "minecraft:nether_bricks").processingTime(350);
  c.crushing([Item.of("minecraft:wither_skeleton_skull").withChance(0.01), Item.of("minecraft:blackstone").withChance(0.25)], "minecraft:blackstone").processingTime(350);
  c.crushing([Item.of("minecraft:ender_pearl").withChance(0.08), Item.of("minecraft:end_stone").withChance(0.2)], "minecraft:end_stone").processingTime(450);
  c.crushing([Item.of("minecraft:heart_of_the_sea").withChance(0.01)], CORALS).processingTime(250);

  c.haunting([Item.of("minecraft:chorus_fruit").withChance(0.3)], "minecraft:apple");
  c.haunting("minecraft:coal", "minecraft:charcoal");
  c.haunting("minecraft:netherrack", "minecraft:basalt");
  c.haunting([Item.of("minecraft:crying_obsidian").withChance(0.125)], "minecraft:obsidian");
  c.haunting("minecraft:fermented_spider_eye", "minecraft:spider_eye");
  c.haunting("minecraft:wither_rose", "minecraft:poppy");

  c.splashing([Item.of("minecraft:slime_ball").withChance(0.4)], "minecraft:magma_cream");
  c.splashing("minecraft:blue_ice", "minecraft:packed_ice");
  c.splashing("minecraft:terracotta", "#minecraft:terracotta");

  c.mixing("3x minecraft:gunpowder", ["#minecraft:coals", "#minecraft:coals", "minecraft:blaze_powder"]);
  c.mixing("minecraft:dripstone_block", ["minecraft:calcite", Fluid.of("minecraft:water", 200)]);
  c.mixing("minecraft:redstone", ["minecraft:netherrack", "minecraft:flint", Fluid.of("minecraft:lava", 50)]);

  c.compacting("minecraft:blaze_rod", ["6x minecraft:blaze_powder"]);
  c.compacting("minecraft:calcite", ["minecraft:gravel", "3x minecraft:bone_meal"]);
  c.compacting("minecraft:deepslate", ["minecraft:stone", Fluid.of("minecraft:lava", 50)]);
  c.compacting([Item.of("minecraft:tuff").withChance(0.8)], ["9x minecraft:cobblestone", Fluid.of("minecraft:lava", 50)]);
  c.compacting("2x create:asurine", ["4x create:zinc_nugget", "2x minecraft:gravel", Fluid.of("minecraft:water", 100)]);
  c.compacting("2x create:crimsite", ["5x minecraft:iron_nugget", "2x minecraft:gravel", Fluid.of("minecraft:lava", 100)]);
  c.compacting("2x create:ochrum", ["2x minecraft:gold_nugget", "2x minecraft:gravel", Fluid.of("minecraft:lava", 100)]);
  c.compacting("2x create:veridium", ["7x create:copper_nugget", "2x minecraft:gravel", Fluid.of("minecraft:lava", 100)]);
  c.compacting([Item.of("minecraft:diamond").withChance(0.3)], ["9x minecraft:coal_block", Fluid.of("minecraft:lava", 100)]).heated();
});
