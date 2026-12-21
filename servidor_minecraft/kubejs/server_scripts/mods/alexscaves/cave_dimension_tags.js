const AC_CAVE_BIOMES = [
  'alexscaves:abyssal_chasm',
  'alexscaves:candy_cavity',
  'alexscaves:forlorn_hollows',
  'alexscaves:magnetic_caves',
  'alexscaves:primordial_caves',
  'alexscaves:toxic_caves'
]

ServerEvents.tags('worldgen/biome', event => {
  event.remove('minecraft:is_overworld', AC_CAVE_BIOMES)
  event.remove('minecraft:is_deep_ocean', AC_CAVE_BIOMES)
})
