ItemEvents.modification(event => {
    event.modify('terramity:hermit_bean', item => {
        item.setFoodProperties(food => { food.hunger(8).saturation(0.8) })
    })
})

ItemEvents.modification(event => {
    event.modify('endrem:witch_eye', item => {
        item.fireResistant = false
    })
})
