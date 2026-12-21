ServerEvents.tags("item", event => { // l2 trait
    event.add("l2hostility:trait_item", "terramity:hexed")
})

ServerEvents.tags("l2hostility:trait", event => {
    event.add("l2hostility:potion_trait", "terramity:hexed")
})