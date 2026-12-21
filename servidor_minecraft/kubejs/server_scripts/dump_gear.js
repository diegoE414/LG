ServerEvents.customCommand('dump_gear', event => {
  const ForgeRegistries = Java.loadClass('net.minecraftforge.registries.ForgeRegistries')
  const EquipmentSlot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')

  const tiers = ['iron', 'golden', 'emerald', 'diamond', 'netherite', 'elvenite', 'voiderite', 'helionite', 'bloody']
  const slots = [EquipmentSlot.MAINHAND, EquipmentSlot.HEAD, EquipmentSlot.CHEST, EquipmentSlot.LEGS, EquipmentSlot.FEET]
  const out = {}
  const errors = {}

  const note = err => {
    const key = '' + err
    errors[key] = (errors[key] || 0) + 1
  }

  const readSlot = (stack, slot) => {
    try {
      return stack.getAttributeModifiers(slot)
    } catch (err) {
      note('stack.getAttributeModifiers: ' + err)
    }
    try {
      return stack.getItem().getAttributeModifiers(slot, stack)
    } catch (err) {
      note('item.getAttributeModifiers: ' + err)
    }
    return null
  }

  const collect = tag => {
    let stacks
    try { stacks = Ingredient.of(tag).stacks } catch (err) { note('tag ' + tag + ': ' + err); return }
    stacks.forEach(stack => record(stack, '' + tag))
  }

  const record = (stack, tag) => {
      const id = '' + stack.id
      if (out[id]) { if (tag) out[id].tags.push(tag); return }
      const rec = { tags: tag ? [tag] : [], slots: {} }
      slots.forEach(slot => {
        const mods = readSlot(stack, slot)
        if (mods === null || mods.isEmpty()) return
        const list = []
        mods.entries().forEach(e => {
          const key = ForgeRegistries.ATTRIBUTES.getKey(e.getKey())
          list.push({
            attribute: key === null ? '' + e.getKey().getDescriptionId() : '' + key,
            amount: e.getValue().getAmount(),
            op: '' + e.getValue().getOperation()
          })
        })
        if (list.length) rec.slots['' + slot.getName()] = list
      })
      out[id] = rec
  }

  tiers.forEach(t => { collect('#forge:' + t + '_tools'); collect('#forge:' + t + '_armor') })
  collect('#armageddon_mod:hollow_tools')
  collect('#forge:hollow_armor')

  const ArmorItem = Java.loadClass('net.minecraft.world.item.ArmorItem')
  ForgeRegistries.ITEMS.getValues().forEach(item => {
    if (!(item instanceof ArmorItem)) return
    try { record(Item.of(ForgeRegistries.ITEMS.getKey(item).toString()), null) } catch (err) { note('armor ' + err) }
  })

  let filled = 0
  for (const k in out) { if (Object.keys(out[k].slots).length) filled++ }

  JsonIO.write('kubejs/gear_dump.json', { items: out })
  console.info('dump_gear: ' + Object.keys(out).length + ' items, ' + filled + ' with modifiers')
  for (const msg in errors) console.warn('dump_gear error x' + errors[msg] + ': ' + msg)
})
