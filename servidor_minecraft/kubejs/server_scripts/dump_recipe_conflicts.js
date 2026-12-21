ServerEvents.customCommand('dump_recipe_conflicts', event => {
  const RecipeType = Java.loadClass('net.minecraft.world.item.crafting.RecipeType')
  const IShapedRecipe = Java.loadClass('net.minecraftforge.common.crafting.IShapedRecipe')
  const ShapelessRecipe = Java.loadClass('net.minecraft.world.item.crafting.ShapelessRecipe')
  const access = event.server.registryAccess()

  const cellKey = ing => {
    if (ing.isEmpty()) return ''
    const ids = {}
    ing.getItems().forEach(stack => {
      const tag = stack.getTag()
      ids[stack.getItem().toString() + (tag ? tag.toString() : '')] = true
    })
    return Object.keys(ids).sort().join('|')
  }

  const entries = []
  let skipped = 0
  event.server.getRecipeManager().getRecipes().forEach(r => {
    if (r.getType() != RecipeType.CRAFTING) return
    const result = r.getResultItem(access)
    const output = result.getItem().toString() + (result.getCount() > 1 ? ' x' + result.getCount() : '')
    const cells = []
    r.getIngredients().forEach(ing => cells.push(cellKey(ing)))
    if (IShapedRecipe.isInstance(r)) {
      const w = r.getRecipeWidth()
      const h = r.getRecipeHeight()
      const rows = []
      const mirrored = []
      for (let y = 0; y < h; y++) {
        const row = cells.slice(y * w, y * w + w)
        rows.push(row.join(','))
        mirrored.push(row.slice().reverse().join(','))
      }
      const a = w + 'x' + h + ':' + rows.join('/')
      const b = w + 'x' + h + ':' + mirrored.join('/')
      entries.push({ id: r.getId().toString(), output: output, key: a < b ? a : b, loose: 'loose:' + cells.filter(c => c.length > 0).sort().join(','), shapeless: false })
    } else if (ShapelessRecipe.isInstance(r)) {
      entries.push({ id: r.getId().toString(), output: output, key: 'loose:' + cells.sort().join(','), loose: null, shapeless: true })
    } else {
      skipped++
    }
  })

  const groups = {}
  entries.forEach(e => {
    (groups[e.key] = groups[e.key] || []).push(e)
    if (e.loose) (groups[e.loose] = groups[e.loose] || []).push(e)
  })

  const conflicts = []
  const duplicates = []
  const seen = {}
  Object.keys(groups).forEach(key => {
    const g = groups[key]
    if (g.length < 2) return
    if (key.indexOf('loose:') == 0 && !g.some(e => e.shapeless)) return
    const ids = g.map(e => e.id).sort()
    const sig = ids.join(' ')
    if (seen[sig]) return
    seen[sig] = true
    const outputs = {}
    g.forEach(e => { outputs[e.output] = true })
    const row = { inputs: key, recipes: g.map(e => e.id + ' -> ' + e.output).sort() }
    if (Object.keys(outputs).length > 1) conflicts.push(row)
    else duplicates.push(row)
  })

  JsonIO.write('kubejs/recipe_conflicts.json', { conflicts: conflicts, duplicates: duplicates, skipped_special: skipped })
  console.info('dump_recipe_conflicts: ' + entries.length + ' crafting recipes, ' + conflicts.length + ' conflicts (different outputs), ' + duplicates.length + ' duplicates (same output), written to kubejs/recipe_conflicts.json')
})
