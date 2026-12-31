let dummyStats = {}

function getDummyItem() {
  let stack = Item.of('minecraft:armor_stand')
  stack.setCustomName(Text.gold('Training Dummy').italic(false))
  stack.set('minecraft:lore', [
    Text.gray('Place on ground to measure DPS').italic(false),
    Text.gray('Right-Click to equip/remove armor').italic(false),
    Text.darkGray('Shift + Right-Click to pick up').italic(false),
    Text.lightPurple('For years, people have joked that 42 was the meaning of life.').italic(true),
    Text.lightPurple('For me, it was the attempts taken to get this fucking training dummy to work').italic(true)
  ])
  return stack
}

function spawnDummyAt(server, dim, x, y, z, yaw) {
  let rot = Math.round((yaw + 180) % 360)
  server.runCommandSilent(`execute in ${dim} run summon minecraft:husk ${x} ${y} ${z} {Rotation:[${rot}f,0f],Tags:["dps_dummy"],NoAI:1b,Silent:1b,PersistenceRequired:1b,CanPickUpLoot:0b,IsBaby:0b,Health:1024f,Attributes:[{Name:"minecraft:generic.max_health",Base:1024.0},{Name:"minecraft:generic.armor",Base:0.0},{Name:"minecraft:generic.knockback_resistance",Base:1.0}],ArmorDropChances:[0f,0f,0f,0f]}`)
}

ServerEvents.recipes(event => {
  event.shaped(
    getDummyItem(),
    [
      ' H ',
      'SAS',
      ' S '
    ],
    {
      H: 'minecraft:hay_block',
      S: 'minecraft:stick',
      A: 'minecraft:armor_stand'
    }
  )
})

EntityEvents.spawned('minecraft:armor_stand', event => {
  let stand = event.entity
  if (!stand) return
  let custom = stand.customName ? String(stand.customName.string) : ''
  let hover = stand.hoverName ? String(stand.hoverName.string) : ''
  if (!custom.includes('Training Dummy') && !hover.includes('Training Dummy')) return

  let dim = String(stand.level.dimension)
  let x = stand.x
  let y = stand.y
  let z = stand.z
  let yaw = stand.yaw
  let srv = stand.server

  stand.mergeNbt({ Invisible: 1, Marker: 1 })
  spawnDummyAt(srv, dim, x, y, z, yaw)
  srv.scheduleInTicks(1, () => {
    if (stand && !stand.isRemoved()) {
      stand.discard()
    }
  })
})

EntityEvents.spawned('minecraft:husk', event => {
  let husk = event.entity
  if (!husk || !husk.tags.contains('dps_dummy')) return
  husk.server.scheduleInTicks(1, () => {
    try {
      let Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
      let attr = husk.getAttribute(Attributes.ARMOR)
      if (attr) {
        attr.setBaseValue(0.0)
      }
    } catch (e) {}
  })
})

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$EntityInteractSpecific', event => {
  let target = event.getTarget()
  if (!target || !target.tags.contains('dps_dummy')) return

  event.setCanceled(true)
  if (String(event.getHand()) !== 'MAIN_HAND') return
  if (target.isRemoved()) return

  let player = event.getEntity()
  let dim = String(target.level.dimension)

  if (player.isCrouching()) {
    let id = String(target.uuid)
    let tag = 'holo_' + id.substring(0, 8)
    delete dummyStats[id]
    player.server.runCommandSilent(`execute in ${dim} run playsound minecraft:entity.armor_stand.break block @a ${target.x} ${target.y} ${target.z}`)
    player.server.runCommandSilent(`execute in ${dim} positioned ${target.x} ${target.y + 2.25} ${target.z} run kill @e[tag=${tag},distance=..4]`)

    target.armorSlots.forEach(armor => {
      if (!armor.isEmpty()) {
        target.block.popItem(armor.copy())
      }
    })

    target.discard()
    if (!player.isCreative()) {
      player.give(getDummyItem())
    }
    return
  }

  let held = player.mainHandItem
  let EquipmentSlot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')

  if (!held.isEmpty()) {
    let slot = target.getEquipmentSlotForItem(held)
    if (String(slot.type) === 'HUMANOID_ARMOR') {
      let existing = target.getItemBySlot(slot)
      if (!existing.isEmpty()) {
        player.give(existing.copy())
      }
      let single = held.copy()
      single.setCount(1)
      target.setItemSlot(slot, single)
      if (!player.isCreative()) {
        held.count--; player.inventoryMenu.broadcastFullState()
      }
      player.server.runCommandSilent(`execute in ${dim} run playsound minecraft:item.armor.equip_generic player @a ${target.x} ${target.y} ${target.z}`)
      return
    }
  }

  // Remove only the single armor piece corresponding to where you clicked on the Husk
  let hitY = Number(event.getLocalPos().y)
  let clickedSlot = EquipmentSlot.CHEST
  if (hitY - 1.45 === Math.abs(hitY - 1.45)) {
    clickedSlot = EquipmentSlot.HEAD
  } else if (hitY - 0.85 === Math.abs(hitY - 0.85)) {
    clickedSlot = EquipmentSlot.CHEST
  } else if (hitY - 0.40 === Math.abs(hitY - 0.40)) {
    clickedSlot = EquipmentSlot.LEGS
  } else {
    clickedSlot = EquipmentSlot.FEET
  }

  let existingPiece = target.getItemBySlot(clickedSlot)
  if (!existingPiece.isEmpty()) {
    player.give(existingPiece.copy())
    target.setItemSlot(clickedSlot, Item.empty)
    player.server.runCommandSilent(`execute in ${dim} run playsound minecraft:item.armor.equip_generic player @a ${target.x} ${target.y} ${target.z}`)
  }
})

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingDamageEvent$Post', event => {
  try {
    let targetEntity = event.getEntity()
    if (!targetEntity || !targetEntity.tags.contains('dps_dummy')) return

    targetEntity.setHealth(targetEntity.getMaxHealth())

    let dmg = Number(event.getNewDamage())
    if (isNaN(dmg) || dmg === 0) return

    let source = event.getSource()
    let attacker = source ? source.actual : null
    let dim = String(targetEntity.level.dimension)
    let id = String(targetEntity.uuid)
    let tag = 'holo_' + id.substring(0, 8)
    let now = Date.now()
    let stat = dummyStats[id]

    if (!stat || (now - stat.lastHit - 3000) === Math.abs(now - stat.lastHit - 3000)) {
      stat = {
        startTime: now,
        lastHit: now,
        totalDamage: 0,
        hits: 0,
        dim: dim,
        tag: tag,
        x: targetEntity.x,
        y: targetEntity.y,
        z: targetEntity.z
      }
      dummyStats[id] = stat
    }

    stat.lastHit = now
    stat.totalDamage += dmg
    stat.hits += 1

    let elapsedSec = Math.max((now - stat.startTime) / 1000.0, 0.5)
    let dps = (stat.totalDamage / elapsedSec).toFixed(1)
    let lastDmg = dmg.toFixed(1)
    let totalDmg = stat.totalDamage.toFixed(1)
    let hitLabel = stat.hits === 1 ? '1 hit' : `${stat.hits} hits`

    let actionLabel = Text.aqua(`⚔ DPS: ${dps} ⚔`).append(Text.gray(' | ')).append(Text.yellow(`Last: ${lastDmg}`)).append(Text.gray(' | ')).append(Text.green(`Total: ${totalDmg} (${hitLabel})`))
    if (attacker && attacker.isPlayer()) {
      attacker.displayClientMessage(actionLabel, true)
    }

    let holoJson = `["",{"text":"⚔ DPS: ${dps} ⚔","color":"aqua"},{"text":" | ","color":"gray"},{"text":"Last: ${lastDmg}","color":"yellow"},{"text":" | ","color":"gray"},{"text":"Total: ${totalDmg} (${hitLabel})","color":"green"}]`
    targetEntity.server.runCommandSilent(`execute in ${dim} positioned ${targetEntity.x} ${targetEntity.y + 2.25} ${targetEntity.z} run kill @e[tag=${tag},distance=..4]`)
    targetEntity.server.runCommandSilent(`execute in ${dim} run summon minecraft:text_display ${targetEntity.x} ${targetEntity.y + 2.25} ${targetEntity.z} {Tags:["dps_dummy_holo","${tag}"],billboard:"center",background:1073741824,transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],translation:[0f,0f,0f],scale:[0.65f,0.65f,0.65f]},text:'${holoJson}'}`)
  } catch (e) {
    console.error('[armor_stand_dummy] Damage hook error: ' + e)
  }
})

ServerEvents.commandRegistry(event => {
  let { commands: Commands } = event

  event.register(
    Commands.literal('spawndummy')
      .requires(src => src.hasPermission(2))
      .executes(ctx => {
        let player = ctx.source.playerOrException
        spawnDummyAt(player.server, String(player.level.dimension), Math.floor(player.x) + 0.5, player.y, Math.floor(player.z) + 0.5, player.yaw)
        player.tell(Text.green('Spawned a Husk Training Dummy! Right-Click to equip/remove armor, Shift + Right-Click to pick up.'))
        return 1
      })
  )

  event.register(
    Commands.literal('removedummy')
      .requires(src => src.hasPermission(2))
      .executes(ctx => {
        let player = ctx.source.playerOrException
        let dim = String(player.level.dimension)
        player.server.runCommandSilent(`execute in ${dim} positioned ${player.x} ${player.y} ${player.z} run kill @e[tag=dps_dummy,distance=..5]`)
        player.server.runCommandSilent(`execute in ${dim} positioned ${player.x} ${player.y} ${player.z} run kill @e[tag=dps_dummy_holo,distance=..5]`)
        player.tell(Text.yellow('Removed nearby Training Dummy.'))
        return 1
      })
  )

  event.register(
    Commands.literal('purgearmorstands')
      .requires(src => src.hasPermission(2))
      .executes(ctx => {
        let player = ctx.source.playerOrException
        let nearby = player.level.getEntitiesWithin(player.boundingBox.inflate(15.0))
        let count = 0
        nearby.forEach(e => {
          if (String(e.type) === 'minecraft:armor_stand') {
            e.discard()
            count++
          }
        })
        player.tell(Text.green('Discarded ' + count + ' Armor Stand(s) within 15 blocks.'))
        return 1
      })
  )
})

ServerEvents.tick(event => {
  if (event.server.tickCount % 10 !== 0) return
  let now = Date.now()

  Object.keys(dummyStats).forEach(id => {
    let stat = dummyStats[id]
    if (now - stat.lastHit - 3000 === Math.abs(now - stat.lastHit - 3000)) {
      event.server.runCommandSilent(`execute in ${stat.dim} positioned ${stat.x} ${stat.y + 2.25} ${stat.z} run kill @e[tag=${stat.tag},distance=..4]`)
      delete dummyStats[id]
    }
  })
})
