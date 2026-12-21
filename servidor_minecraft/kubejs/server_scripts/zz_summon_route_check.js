ServerEvents.recipes(event => {
  let found = []
  let farms = { '39_home_farms': 0, '40_sample_farms': 0 }
  event.forEachRecipe({ mod: 'linggango_integration' }, r => {
    let id = String(r.getId())
    if (id.indexOf('38_summon_routes') >= 0) found.push(id)
    Object.keys(farms).forEach(k => { if (id.indexOf(k + '/') >= 0) farms[k]++ })
  })
  console.info('SUMMON_ROUTE_COUNT ' + found.length)
  found.forEach(id => console.info('SUMMON_ROUTE_OK ' + id))
  console.info('FARM_COUNT home ' + farms['39_home_farms'] + '/10 sample ' + farms['40_sample_farms'] + '/145')
})
