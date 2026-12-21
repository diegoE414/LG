ServerEvents.customCommand('dump_items', event => {
  const ids = Item.getTypeList()
  JsonIO.write('kubejs/gacha_items.json', { items: ids })
  console.info('dump_items: wrote ' + ids.length + ' item ids to kubejs/gacha_items.json')
})
