ServerEvents.tags('block', event => {
  event.remove('minecraft:crops', '#mysticalagriculture:crops')
  event.add('minecraft:bee_growables', '#mysticalagriculture:crops')
  event.add('ae2:growth_acceleratable', '#mysticalagriculture:crops')
})
