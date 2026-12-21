StartupEvents.registry("item", event => {
    event.create("terramity:hexed", "trait")
})

StartupEvents.registry("l2hostility:trait", event => {
    event.create("terramity:hexed", "effect")
        .color("RED")
        .fixedLevel("terramity:hexed", 60, 0)
})