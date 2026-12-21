ServerEvents.recipes(e => {
  e.remove({ id: "armageddon_mod:echoingscraprecipe" });
  e.remove({ id: "armageddon_mod:mossy_helionite_brick_stairs_recipe2" });
  e.remove({ id: "armageddon_mod:bloody_helionite_brick_stairs_recipe" });


  e.shaped("armageddon_mod:iron_ring", ["ABA", "B B", "ABA"], {
    A: "create:iron_sheet",
    B: "minecraft:iron_ingot",
  });

  e.shaped("armageddon_mod:bee_stinger", [" A ", "ABA", " A "], {
    A: "minecraft:poisonous_potato",
    B: "minecraft:flint",
  });

  e.shaped("armageddon_mod:guardians_crystal", [" AB", "ACA", "BA "], {
    A: "minecraft:prismarine_shard",
    B: "minecraft:sea_lantern",
    C: "armageddon_mod:khyros_tear",
  });

  e.shaped("armageddon_mod:wither_spine", ["   ", "ABA", "CCC"], {
    A: "mythsandlegends:scorched_bone",
    B: "minecraft:wither_rose",
    C: "minecraft:bone_block",
  });

  e.shaped("armageddon_mod:bloody_block", ["AAA", "AAA", "AAA"], {
    A: "armageddon_mod:bloody_ingot"
  });

  e.shaped("armageddon_mod:blindfold", ["AB ", "BCB", " BB"], {
    A: "minecraft:string",
    B: "minecraft:white_wool",
    C: "armageddon_mod:khyros_tear",
  });

  e.shaped("armageddon_mod:fisher_hat", ["AAA", "BDB", "C C"], {
    A: "minecraft:leather",
    B: "minecraft:cod",
    C: "minecraft:string",
    D: "armageddon_mod:khyros_tear"
  });

  e.shaped("armageddon_mod:hunter_cloak", ["ABA", "ACA", "A A"], {
    A: "minecraft:leather",
    B: "minecraft:leather_chestplate",
    C: "armageddon_mod:khyros_tear",
  });

});
