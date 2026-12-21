ServerEvents.recipes(e => {
  e.shaped("simplyswords:runic_tablet", ["AAA", "ABA", "AAA"], {
    A: "#forge:stone",
    B: "minecraft:amethyst_shard",
  });

  e.shapeless(Item.of("simplyswords:runic_tablet", 4), [
    "minecraft:amethyst_shard",
    "armageddon_mod:voiderite",
    "#forge:stone",
    "#forge:stone",
    "#forge:stone",
    "#forge:stone",
  ]);
});
