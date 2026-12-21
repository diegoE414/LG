ServerEvents.customCommand('dump_unnamed_more', event => {
  const ForgeRegistries = Java.loadClass('net.minecraftforge.registries.ForgeRegistries')
  const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  const Registries = Java.loadClass('net.minecraft.core.registries.Registries')
  const Language = Java.loadClass('net.minecraft.locale.Language')
  const lang = Language.getInstance()
  const out = {}
  let total = 0

  const scan = (name, keys, keyOf) => {
    const hits = []
    keys.forEach(id => {
      const key = keyOf(id)
      if (key && !lang.has(key)) hits.push(id.toString() + ' = ' + key)
    })
    hits.sort()
    out[name] = hits
    total += hits.length
  }

  const forge = (name, registry, keyOf) => scan(name, registry.getKeys(), id => keyOf(registry.getValue(id)))
  forge('mob_effects', ForgeRegistries.MOB_EFFECTS, e => e.getDescriptionId())
  forge('enchantments', ForgeRegistries.ENCHANTMENTS, e => e.getDescriptionId())
  forge('attributes', ForgeRegistries.ATTRIBUTES, a => a.getDescriptionId())
  forge('entity_types', ForgeRegistries.ENTITY_TYPES, t => t.getDescriptionId())
  forge('blocks', ForgeRegistries.BLOCKS, b => b.getDescriptionId())
  forge('fluids', ForgeRegistries.FLUIDS, f => f.getFluidType().getDescriptionId())
  forge('potions', ForgeRegistries.POTIONS, p => 'item.minecraft.potion.effect.' + p.getName(''))

  scan('creative_tabs', BuiltInRegistries.CREATIVE_MODE_TAB.keySet(), id => {
    const c = BuiltInRegistries.CREATIVE_MODE_TAB.get(id).getDisplayName().getContents()
    return c.getClass().getSimpleName() == 'TranslatableContents' ? c.getKey() : null
  })

  const access = event.server.registryAccess()
  scan('biomes', access.registryOrThrow(Registries.BIOME).keySet(), id => 'biome.' + id.getNamespace() + '.' + id.getPath())
  const damage = access.registryOrThrow(Registries.DAMAGE_TYPE)
  scan('death_messages', damage.keySet(), id => 'death.attack.' + damage.get(id).msgId())

  JsonIO.write('kubejs/unnamed_more.json', out)
  console.info('dump_unnamed_more: ' + total + ' raw keys, written to kubejs/unnamed_more.json')
})
