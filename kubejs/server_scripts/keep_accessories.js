const savedAccessories = {}

EntityEvents.death('minecraft:player', event => {
  const player = event.player
  const uuid = player.uuid.toString()
  const cap = player.accessoriesCapability()
  if (!cap) return

  const items = []
  cap.getContainers().forEach((slotType, container) => {
    const inv = container.getAccessories()
    for (let i = 0; i < inv.getContainerSize(); i++) {
      const stack = inv.getItem(i)
      if (!stack.isEmpty()) {
        items.push({ slot: slotType, index: i, stack: stack.copy() })
        inv.setItem(i, 'minecraft:air')
      }
    }
  })
  savedAccessories[uuid] = items
})

PlayerEvents.respawned(event => {
  const player = event.player
  const uuid = player.uuid.toString()
  const items = savedAccessories[uuid]
  if (!items || items.length === 0) return

  const cap = player.accessoriesCapability()
  if (cap) {
    items.forEach(entry => {
      const container = cap.getContainers().get(entry.slot)
      if (container) {
        container.getAccessories().setItem(entry.index, entry.stack)
      } else {
        player.give(entry.stack)
      }
    })
  }
  delete savedAccessories[uuid]
})
