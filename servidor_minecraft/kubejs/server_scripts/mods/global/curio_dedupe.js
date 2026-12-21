ServerEvents.recipes(e => {
  const swaps = {
    "terramity:cloud_in_a_bottle": "confluence:cloud_in_a_bottle",
    "artifacts:cloud_in_a_bottle": "confluence:cloud_in_a_bottle",
    "artifacts:flippers": "confluence:flipper",
    "terramity:flippers": "confluence:flipper",
    "artifacts:power_glove": "confluence:power_glove",
    "moreartifacts:mechanical_glove": "confluence:mechanical_glove",
    "artifacts:fire_gauntlet": "confluence:fire_gauntlet",
    "artifacts:feral_claws": "confluence:feral_claws",
    "moreartifacts:ankh_charm": "confluence:ankh_charm",
    "moreartifacts:ankh_shield": "confluence:ankh_shield",
    "moreartifacts:cobalt_shield": "confluence:cobalt_shield",
    "moreartifacts:obsidian_shield": "confluence:obsidian_shield",
    "moreartifacts:hero_shield": "confluence:hero_shield",
    "moreartifacts:obsidian_skull": "confluence:obsidian_skull",
    "artifacts:obsidian_skull": "confluence:obsidian_skull",
    "artifacts:panic_necklace": "confluence:panic_necklace",
    "artifacts:cross_necklace": "confluence:cross_necklace",
    "moreartifacts:fast_clock": "confluence:fast_clock",
    "moreartifacts:bezoar": "confluence:bezoar",
    "moreartifacts:vitamins": "confluence:vitamins",
    "moreartifacts:shackle": "confluence:shackle",
    "moreartifacts:magic_quiver": "confluence:magic_quiver",
    "uniqueaccessories:magick_quiver": "confluence:magic_quiver",
    "moreartifacts:molten_quiver": "confluence:molten_quiver",
    "uniqueaccessories:ancient_chisel": "confluence:ancient_chisel",
    "confluence:black_belt": "uniqueaccessories:black_belt",
    "uniqueaccessories:tabi": "confluence:tabi",
    "uniqueaccessories:master_ninja_tabi": "confluence:master_ninja_gear",
    "confluence:toolbelt": "uniqueaccessories:tool_belt",
    "confluence:moon_stone": "uniqueaccessories:moon_stone",
    "confluence:sun_stone": "uniqueaccessories:sun_stone",
    "confluence:ice_skates": "relics:ice_skates",
    "oddaccessories:universal_attractor": "artifacts:universal_attractor",
  };
  const froms = Object.keys(swaps);
  e.forEachRecipe({ input: froms }, r => {
    froms.forEach(from => r.replaceInput(from, swaps[from]));
  });
  e.remove({ output: froms });
  e.remove({ id: "confluence:molten_quiver" });
  e.remove({ id: "confluence:ice_skates" });
});
