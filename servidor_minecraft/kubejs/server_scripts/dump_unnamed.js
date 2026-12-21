ServerEvents.customCommand('dump_unnamed', event => {
  const unnamed = []
  Item.getTypeList().forEach(id => {
    const stack = Item.of(id)
    const shown = stack.getHoverName().getString()
    if (shown === stack.getDescriptionId() || shown.length === 0) unnamed.push(id + ' = ' + shown)
  })
  JsonIO.write('kubejs/unnamed_items.json', { unnamed: unnamed })
  console.info('dump_unnamed: ' + unnamed.length + ' items show a raw key, written to kubejs/unnamed_items.json')
})
