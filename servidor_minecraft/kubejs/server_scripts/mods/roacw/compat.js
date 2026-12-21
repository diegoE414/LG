const ROACW_AURIC_ORES = ["roacw:auric_ore", "roacw:deepslate_auric_ore"];

ServerEvents.tags("item", e => {
  e.add("forge:ores/auric", ROACW_AURIC_ORES);
  e.add("forge:ores", ROACW_AURIC_ORES);
  e.add("forge:ores_in_ground/stone", "roacw:auric_ore");
  e.add("forge:ores_in_ground/deepslate", "roacw:deepslate_auric_ore");
  e.add("forge:raw_materials/auric", "roacw:raw_auric_chunk");
  e.add("forge:raw_materials", "roacw:raw_auric_chunk");
  e.add("forge:ingots/auric", "roacw:auric_ingot");
  e.add("forge:ingots", "roacw:auric_ingot");
  e.add("forge:storage_blocks/auric", "roacw:auric_block");
  e.add("forge:storage_blocks/raw_auric", "roacw:raw_auric_block");
  e.add("forge:storage_blocks", ["roacw:auric_block", "roacw:raw_auric_block"]);
});

ServerEvents.tags("block", e => {
  e.add("forge:ores/auric", ROACW_AURIC_ORES);
  e.add("forge:ores", ROACW_AURIC_ORES);
  e.add("forge:ores_in_ground/stone", "roacw:auric_ore");
  e.add("forge:ores_in_ground/deepslate", "roacw:deepslate_auric_ore");
  e.add("forge:storage_blocks/auric", "roacw:auric_block");
  e.add("forge:storage_blocks/raw_auric", "roacw:raw_auric_block");
  e.add("forge:storage_blocks", ["roacw:auric_block", "roacw:raw_auric_block"]);
});

ServerEvents.recipes(e => {
  [
    ["roacw:auric_ore", "minecraft:cobblestone"],
    ["roacw:deepslate_auric_ore", "minecraft:cobbled_deepslate"],
  ].forEach(([ore, stone]) => {
    e.recipes.create.crushing(
      [
        "roacw:raw_auric_chunk",
        Item.of("roacw:raw_auric_chunk").withChance(0.75),
        Item.of("create:experience_nugget").withChance(0.75),
        Item.of(stone).withChance(0.125),
      ],
      ore
    ).id(`linggango:roacw/crushing/${ore.split(":")[1]}`);
  });
});
