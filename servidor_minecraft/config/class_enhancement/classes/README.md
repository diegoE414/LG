# Class files

Every `*.json` file in this folder is one class. The file name is the class id (`north_mage.json` -> `north_mage`),
so keep it lowercase with `a-z 0-9 _ - .`. Changing a file name changes the id, and players who picked the old id
lose their class.

Classes also load from datapacks and mod jars at `data/<namespace>/class_enhancement/class/<id>.json`.
A file here replaces a datapack class with the same id. Run `/reload` after editing, no restart needed.
Problems (unknown items, bad numbers, typos) are written to the log, and operators get a chat notice.

```json
{
  "name": "Vanguard",
  "description": "Trained in combat, you are just stronger than the average.",
  "icon": "minecraft:stone_sword",
  "color": "#D46A4E",
  "order": 10,
  "growth": 0.06,
  "tags": ["Melee", "Defense"],
  "stats": ["&a+30% Melee Damage", "&c-15% Speed"],
  "attributes": [
    "minecraft:generic.armor=4.0",
    "minecraft:generic.movement_speed=-0.15:multiply_base"
  ],
  "main_hand": "minecraft:stone_sword",
  "off_hand": "",
  "armor": ["minecraft:iron_helmet", "minecraft:iron_chestplate"],
  "items": ["minecraft:bread=5", "minecraft:stone_pickaxe{Enchantments:[{id:\"minecraft:unbreaking\",lvl:3s}]}=1"],
  "commands": ["scale set pehkui:height 1.0 %player%"],
  "skill": {
    "id": "yourmod:shield_wall",
    "name": "Shield Wall",
    "description": "Block all damage for 3 seconds.",
    "icon": "minecraft:shield",
    "cooldown": "2m",
    "stacks": 0,
    "passive": false,
    "params": {}
  },
  "passives": [
    { "id": "yourmod:iron_skin", "name": "Iron Skin", "description": "Take less damage while standing still." },
    { "name": "Heavy", "description": "You sink in water.", "drawback": true }
  ],
  "data": {},
  "hidden": false,
  "enabled": true
}
```

Every field is optional.

| Field | Meaning |
| --- | --- |
| `name`, `description` | Plain text with `&` colour codes, a translation key, or a JSON text component. |
| `icon` | Item shown in the menu. Defaults to the main hand item, then the first armor or item. |
| `color` | Accent colour for the menu and skill HUD. |
| `order` | Lower numbers are listed first. Ties sort by id. |
| `tags` | Short labels shown on the class and matched by the menu search. |
| `stats` | Lines shown under Traits. Holding Shift in the menu shows the exact `attributes` instead. |
| `attributes` | `attribute=value` or `attribute=value:operation`, where operation is `addition`, `multiply_base` or `multiply_total`. |
| `growth` | 0 to 1. Every milestone the player has reached multiplies the positive `attributes` values by 1 + growth for each one. Downsides never grow. Milestones are the advancement ids listed under `[growth] milestones` in `class_enhancement-common.toml`. |
| `main_hand`, `off_hand`, `armor`, `items` | `namespace:item`, optional `{nbt}`, optional `=count`. Armor goes to its slot when the slot is empty, anything else goes to the inventory. |
| `commands` | Run as the server with full permission when the class is picked. `%player%` and `%uuid%` are replaced. |
| `skill` | The skill bound to the skill key. `id` links it to code registered by a mod through the Class API. Without an `id` the skill is only shown in the menu. `cooldown` is ticks or a duration like `90s`, `2m`, `1m30s`. `stacks` draws that many pips on the HUD. `passive: true` means the key does nothing and the HUD only shows its state. |
| `passives` | Always-on traits listed in the menu. An `id` runs code registered by a mod. `drawback: true` marks it as a downside. |
| `params` | Free-form numbers and text handed to the skill or passive code. |
| `data` | Free-form data other mods can read from the class. In Linggango, `"requires_difficulty": "chaos"` (or `hard`, `veteran`) locks the class in the menu below that Difficulty Enhancement tier. |
| `hidden` | Not offered in the menu. Can still be given with `/class set`. |
| `enabled` | `false` removes the class, including a built-in or datapack class with the same id. |

Commands: `/class`, `/class list`, `/class of <player>`, and for operators `/class set <players> <class> [giveKit]`,
`/class clear`, `/class respec`, `/class open`, `/class resetcooldown`.
