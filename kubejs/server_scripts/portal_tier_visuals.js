const TIER_SCALES = {
  1: 0.65,
  2: 0.80,
  3: 1.00,
  4: 1.20,
  5: 1.40,
  6: 1.60,
  7: 1.85
}

function applyPortalTierScale(portal) {
  let nbt = portal.nbt
  if (!nbt) return 3
  let tier = Number(nbt.tier || 3)
  let targetScale = TIER_SCALES[tier] || 1.0

  if (!portal.tags.contains('tier_scaled')) {
    portal.addTag('tier_scaled')
    portal.mergeNbt({ scale: targetScale })
    try {
      let Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
      let attr = portal.getAttribute(Attributes.SCALE)
      if (attr) attr.setBaseValue(targetScale)
    } catch (e) {}
  }
  return tier
}

EntityEvents.spawned('raidportals:raid_portal', event => {
  let portal = event.entity
  if (!portal) return
  portal.server.scheduleInTicks(2, () => {
    if (portal && !portal.isRemoved()) {
      applyPortalTierScale(portal)
    }
  })
})

ServerEvents.tick(event => {
  if (event.server.tickCount % 10 !== 0) return

  event.server.players.forEach(player => {
    let dim = String(player.level.dimension)
    let nearby = player.level.getEntitiesWithin(player.boundingBox.inflate(48.0))

    nearby.forEach(e => {
      if (String(e.type) !== 'raidportals:raid_portal') return
      let tier = applyPortalTierScale(e)
      let x = e.x.toFixed(2)
      let y = (e.y + 1.0).toFixed(2)
      let z = e.z.toFixed(2)

      if (tier === 1 || tier === 2) {
        // Weak, flickering smoke wisps
        event.server.runCommandSilent(`execute in ${dim} run particle minecraft:smoke ${x} ${y} ${z} 0.35 0.5 0.35 0.01 4 normal`)
      } else if (tier === 3 || tier === 4) {
        // Moderate arcane sparks
        event.server.runCommandSilent(`execute in ${dim} run particle minecraft:enchant ${x} ${y} ${z} 0.55 0.8 0.55 0.2 8 normal`)
      } else {
        // Powerful Tier 5-7 energy aura
        event.server.runCommandSilent(`execute in ${dim} run particle minecraft:dragon_breath ${x} ${y} ${z} 0.8 1.2 0.8 0.02 10 normal`)
        event.server.runCommandSilent(`execute in ${dim} run particle minecraft:end_rod ${x} ${y} ${z} 0.9 1.3 0.9 0.03 5 normal`)
      }
    })
  })
})
