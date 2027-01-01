const INVASION_CONFIG = {
  checkIntervalTicks: 18000,
  naturalSpawnChance: 0.30,
  riftDurationTicks: 1200,
  duelTimeoutTicks: 6000,
  arenaDim: 'invasion:arena',
  arenaCenter: { x: 0, y: 100, z: 0 },
  playerSpawn: { x: 0.5, y: 101, z: -10.5, yaw: 0 },
  invaderSpawn: { x: 0.5, y: 101, z: 10.5 }
}

const TIER_REWARDS = {
  low: [
    { id: 'minecraft:iron_sword', enchants: { 'minecraft:sharpness': 2, 'minecraft:unbreaking': 2 } },
    { id: 'minecraft:shield', enchants: { 'minecraft:unbreaking': 2 } },
    { id: 'minecraft:golden_carrot', count: 6 },
    { id: 'minecraft:splash_potion', count: 2 }
  ],
  mid: [
    { id: 'minecraft:diamond_sword', enchants: { 'minecraft:sharpness': 3, 'minecraft:unbreaking': 3 } },
    { id: 'bks_armor:alberich_boots', enchants: { 'minecraft:protection': 3, 'minecraft:unbreaking': 3 } },
    { id: 'minecraft:golden_apple', count: 2 },
    { id: 'epicfight:skillbook', count: 1 }
  ],
  high: [
    { id: 'bks_armor:alberich_chestplate', mending: true, enchants: { 'minecraft:protection': 4, 'minecraft:unbreaking': 3 } },
    { id: 'bks_armor:alberich_helmet', mending: true, enchants: { 'minecraft:protection': 4, 'minecraft:unbreaking': 3 } },
    { id: 'minecraft:diamond_sword', mending: true, enchants: { 'minecraft:sharpness': 4, 'minecraft:unbreaking': 3, 'minecraft:sweeping_edge': 3 } },
    { id: 'minecraft:enchanted_golden_apple', count: 1 },
    { id: 'epicfight:skillbook', count: 1 }
  ],
  master: [
    { id: 'bks_armor:zamor_leggings', mending: true, name: 'Grandmaster Invader Cuirass', enchants: { 'minecraft:protection': 4, 'minecraft:unbreaking': 3 } },
    { id: 'bks_armor:zamor_helmet', mending: true, name: 'Grandmaster Invader Helm', enchants: { 'minecraft:protection': 4, 'minecraft:unbreaking': 3 } },
    { id: 'minecraft:netherite_sword', mending: true, name: 'Grandmaster Invader Blade', enchants: { 'minecraft:sharpness': 5, 'minecraft:unbreaking': 3, 'minecraft:looting': 3 } },
    { id: 'minecraft:totem_of_undying', count: 1 },
    { id: 'minecraft:enchanted_golden_apple', count: 1 },
    { id: 'epicfight:skillbook', count: 2 }
  ]
}

const activeRifts = []
let activeDuel = null
let arenaBuilt = false

function buildArenaPlatform(server) {
  let cx = 0, cy = 100, cz = 0, dim = INVASION_CONFIG.arenaDim
  server.runCommandSilent(`execute in ${dim} run fill ${cx - 17} ${cy} ${cz - 17} ${cx + 17} ${cy} ${cz + 17} minecraft:polished_deepslate`)
  server.runCommandSilent(`execute in ${dim} run fill ${cx - 15} ${cy} ${cz - 15} ${cx + 15} ${cy} ${cz + 15} minecraft:crying_obsidian`)
  server.runCommandSilent(`execute in ${dim} run fill ${cx - 12} ${cy} ${cz - 12} ${cx + 12} ${cy} ${cz + 12} minecraft:obsidian`)
  server.runCommandSilent(`execute in ${dim} run fill ${cx - 17} ${cy + 1} ${cz - 17} ${cx + 17} ${cy + 14} ${cz + 17} minecraft:barrier hollow`)
  server.runCommandSilent(`execute in ${dim} run fill ${cx - 16} ${cy + 1} ${cz - 16} ${cx + 16} ${cy + 13} ${cz + 16} minecraft:air`)
  for (let sx of [-15, 15]) for (let sz of [-15, 15]) {
    server.runCommandSilent(`execute in ${dim} run setblock ${sx} ${cy + 1} ${sz} minecraft:soul_lantern`)
  }
  let variant = Math.floor(Math.random() * 5)
  if (variant === 1) {
    for (let px of [-6, 5]) for (let pz of [-6, 5]) {
      server.runCommandSilent(`execute in ${dim} run fill ${px} ${cy + 1} ${pz} ${px + 1} ${cy + 7} ${pz + 1} minecraft:polished_blackstone_bricks`)
      server.runCommandSilent(`execute in ${dim} run fill ${px} ${cy + 4} ${pz} ${px + 1} ${cy + 4} ${pz + 1} minecraft:gilded_blackstone`)
    }
  } else if (variant === 2) {
    for (let wx of [-8, 8]) {
      server.runCommandSilent(`execute in ${dim} run fill ${wx} ${cy + 1} -3 ${wx} ${cy + 2} 3 minecraft:deepslate_brick_wall`)
      server.runCommandSilent(`execute in ${dim} run setblock ${wx} ${cy + 1} -4 minecraft:chiseled_deepslate`)
      server.runCommandSilent(`execute in ${dim} run setblock ${wx} ${cy + 1} 4 minecraft:chiseled_deepslate`)
    }
    for (let px of [-4, 4]) for (let pz of [-4, 4]) {
      server.runCommandSilent(`execute in ${dim} run fill ${px} ${cy + 1} ${pz} ${px} ${cy + 5} ${pz} minecraft:obsidian`)
      server.runCommandSilent(`execute in ${dim} run setblock ${px} ${cy + 6} ${pz} minecraft:soul_lantern`)
    }
  } else if (variant === 3) {
    for (let px of [-7, 6]) for (let pz of [-7, 6]) {
      server.runCommandSilent(`execute in ${dim} run fill ${px} ${cy + 1} ${pz} ${px + 1} ${cy + 7} ${pz + 1} minecraft:polished_blackstone_bricks`)
      server.runCommandSilent(`execute in ${dim} run fill ${px} ${cy + 4} ${pz} ${px + 1} ${cy + 4} ${pz + 1} minecraft:gilded_blackstone`)
    }
    for (let wx of [-7, 6]) {
      server.runCommandSilent(`execute in ${dim} run fill ${wx} ${cy + 1} -2 ${wx} ${cy + 2} 2 minecraft:deepslate_brick_wall`)
    }
    for (let wz of [-7, 6]) {
      server.runCommandSilent(`execute in ${dim} run fill -2 ${cy + 1} ${wz} 2 ${cy + 1} ${wz} minecraft:polished_deepslate_slab`)
    }
  } else if (variant === 4) {
    server.runCommandSilent(`execute in ${dim} run fill -1 ${cy + 1} -1 1 ${cy + 1} 1 minecraft:crying_obsidian`)
    server.runCommandSilent(`execute in ${dim} run setblock 0 ${cy + 2} 0 minecraft:soul_campfire`)
    for (let px of [-9, 8]) for (let pz of [-9, 8]) {
      server.runCommandSilent(`execute in ${dim} run fill ${px} ${cy + 1} ${pz} ${px + 1} ${cy + 6} ${pz + 1} minecraft:obsidian`)
      server.runCommandSilent(`execute in ${dim} run setblock ${px} ${cy + 7} ${pz} minecraft:soul_lantern`)
    }
    for (let sx of [-5, 5]) for (let sz of [-5, 5]) {
      server.runCommandSilent(`execute in ${dim} run fill ${sx} ${cy + 1} ${sz} ${sx} ${cy + 2} ${sz} minecraft:chiseled_deepslate`)
    }
  }
}

function spawnInvasionRift(server, dim, x, y, z, tier) {
  tier = Math.max(1, Math.min(10, Math.floor(tier)))
  let riftId = `rift_${server.tickCount}_${Math.floor(Math.random() * 9999)}`
  let tag = `invasion_core_${riftId}`
  let nbt = `{Tags:["${tag}","invasion_rift_core"],Glowing:1b,glow_color_override:14423100,item:{id:"minecraft:nether_star",count:1},transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],translation:[0f,0f,0f],scale:[1.6f,1.6f,1.6f]}}`
  server.runCommandSilent(`execute in ${dim} run summon minecraft:item_display ${x} ${y + 1.3} ${z} ${nbt}`)
  server.runCommandSilent(`execute in ${dim} run playsound minecraft:event.raid.horn master @a[x=${x},y=${y},z=${z},distance=..64] ${x} ${y} ${z} 1.5 0.75`)
  activeRifts.push({ id: riftId, tag: tag, dim: dim, x: x, y: y, z: z, tier: tier, expiresAt: server.tickCount + INVASION_CONFIG.riftDurationTicks })
}

function removeRift(server, index) {
  let r = activeRifts[index]
  if (!r) return
  server.runCommandSilent(`execute in ${r.dim} run kill @e[tag=${r.tag}]`)
  activeRifts.splice(index, 1)
}

function startInvasionDuel(server, player, rift) {
  if (activeDuel !== null) {
    player.tell(Text.red('An Invasion Arena duel is already in progress!'))
    return
  }
  let returnDim = String(player.level.dimension), returnX = player.x, returnY = player.y, returnZ = player.z
  let tier = rift.tier, duelTag = `invasion_boss_${server.tickCount}`
  player.health = player.maxHealth
  player.foodLevel = 20
  let ps = INVASION_CONFIG.playerSpawn, is = INVASION_CONFIG.invaderSpawn
  server.runCommandSilent(`forceload add -32 -32 32 32`)
  server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run forceload add -32 -32 32 32`)
  server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run tp ${player.username} ${ps.x} ${ps.y} ${ps.z} ${ps.yaw} 0`)
  server.scheduleInTicks(5, () => {
    buildArenaPlatform(server)
    server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run tp ${player.username} ${ps.x} ${ps.y} ${ps.z} ${ps.yaw} 0`)
    let bonusHp = 60 + (tier * 25)
    let isKing = tier >= 8 ? "1b" : "0b"
    // Summon cleanly without pre-NBT so bks_invaders runs finalizeSpawn (equips weapon, armor, archetype & Epic Fight skill tree)
    server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run summon bks_invaders:invader ${is.x} ${is.y} ${is.z}`)
    server.scheduleInTicks(2, () => {
      server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run tag @e[type=bks_invaders:invader,x=${is.x},y=${is.y},z=${is.z},distance=..6,limit=1,sort=nearest] add ${duelTag}`)
      server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run tag @e[tag=${duelTag}] add invasion_arena_boss`)
      server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run data merge entity @e[tag=${duelTag},limit=1] {invader_bandit_rank:${tier},invader_bandit_king:${isKing},PersistenceRequired:1b,CustomName:'{"text":"Tier ${tier} Invader","color":"red","bold":true}',CustomNameVisible:1b,attributes:[{id:"minecraft:generic.max_health",base:${bonusHp}d}]}`)
      server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run effect give @e[tag=${duelTag}] minecraft:instant_health 1 10 true`)
    })
  })
  activeDuel = { playerUuid: String(player.uuid), playerName: player.username, returnDim: returnDim, returnX: returnX, returnY: returnY, returnZ: returnZ, tier: tier, duelTag: duelTag, endsAt: server.tickCount + INVASION_CONFIG.duelTimeoutTicks, graceUntil: server.tickCount + 40 }
  server.runCommandSilent(`title ${player.username} title {"text":"INVASION: TIER ${tier}","color":"dark_red","bold":true}`)
  server.runCommandSilent(`title ${player.username} subtitle {"text":"Invader AI Rank ${tier} • Defeat or be cast out","color":"gray"}`)
}

let victoryExit = null

function finishVictoryExit(server) {
  if (!victoryExit) return
  let v = victoryExit
  victoryExit = null
  server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run kill @e[tag=invasion_exit_core]`)
  server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run forceload remove -32 -32 32 32`)
  let player = server.players.find(pl => String(pl.uuid) === v.playerUuid)
  if (player && String(player.level.dimension) === INVASION_CONFIG.arenaDim) {
    server.runCommandSilent(`execute in ${v.returnDim} run tp ${player.username} ${v.returnX} ${v.returnY} ${v.returnZ}`)
    server.runCommandSilent(`execute in ${v.returnDim} run playsound minecraft:entity.enderman.teleport master ${player.username} ${v.returnX} ${v.returnY} ${v.returnZ} 1.0 1.0`)
    grantInvasionRewards(server, player, v.tier)
  }
}

function endInvasionDuel(server, won, reasonText) {
  if (!activeDuel) return
  let d = activeDuel
  activeDuel = null
  server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run kill @e[tag=${d.duelTag}]`)
  let player = server.players.find(p => String(p.uuid) === d.playerUuid)
  if (!player) {
    server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run forceload remove -32 -32 32 32`)
    return
  }
  player.health = player.maxHealth
  player.foodLevel = 20
  player.saturation = 20
  server.runCommandSilent(`effect clear ${player.username}`)
  if (won) {
    server.runCommandSilent(`title ${player.username} title {"text":"INVASION REPELLED","color":"gold","bold":true}`)
    server.runCommandSilent(`title ${player.username} subtitle {"text":"20s to loot • Step into center rift to exit","color":"yellow"}`)
    server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run playsound minecraft:ui.toast.challenge_complete master ${player.username} 0.5 101 0.5 1.0 1.0`)
    let exitNbt = `{Tags:["invasion_exit_core"],Glowing:1b,glow_color_override:16766720,item:{id:"minecraft:ender_pearl",count:1},transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],translation:[0f,0f,0f],scale:[1.4f,1.4f,1.4f]}}`
    server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run summon minecraft:item_display 0.5 102.2 0.5 ${exitNbt}`)
    victoryExit = { playerUuid: d.playerUuid, returnDim: d.returnDim, returnX: d.returnX, returnY: d.returnY, returnZ: d.returnZ, tier: d.tier, expiresAt: server.tickCount + 400 }
  } else {
    server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run forceload remove -32 -32 32 32`)
    server.runCommandSilent(`execute in ${d.returnDim} run tp ${player.username} ${d.returnX} ${d.returnY} ${d.returnZ}`)
    server.runCommandSilent(`title ${player.username} title {"text":"INVASION FAILED","color":"red","bold":true}`)
    server.runCommandSilent(`title ${player.username} subtitle {"text":"${reasonText}","color":"gray"}`)
    server.runCommandSilent(`execute in ${d.returnDim} run playsound minecraft:entity.enderman.teleport master ${player.username} ${d.returnX} ${d.returnY} ${d.returnZ} 1.0 0.6`)
  }
}

function grantInvasionRewards(server, player, tier) {
  let poolKey = tier <= 2 ? 'low' : (tier <= 5 ? 'mid' : (tier <= 8 ? 'high' : 'master'))
  let pool = TIER_REWARDS[poolKey]
  let chosen = pool[Math.floor(Math.random() * pool.length)]
  let item = Item.of(chosen.id, chosen.count || 1)
  if (chosen.enchants) {
    for (let [enchId, lvl] of Object.entries(chosen.enchants)) item = item.enchant(enchId, lvl)
  }
  if (chosen.mending) item = item.enchant('minecraft:mending', 1)
  if (chosen.name) item = Item.of(`${chosen.id}[minecraft:custom_name=\x27{"text":"${chosen.name}","color":"gold","italic":false}\x27]`, chosen.count || 1)
  player.give(item)
  player.addXP(tier * 35)
  player.tell(Text.of([Text.gold('[Invasion] '), Text.white(`You defeated the Tier ${tier} Invader and claimed your combat spoils!`)]))
}

ServerEvents.recipes(event => {
  event.shaped(Item.of('minecraft:ender_eye[minecraft:custom_name=\x27{"text":"Invasion Sigil","color":"dark_red","italic":false}\x27]'), [' C ', 'CEC', ' C '], { C: 'minecraft:crying_obsidian', E: 'minecraft:ender_eye' })
})

ItemEvents.rightClicked('minecraft:ender_eye', event => {
  let item = event.item
  if (!item.hoverName || !String(item.hoverName.string).includes('Invasion Sigil')) return
  if (String(event.hand) !== 'MAIN_HAND') return
  let player = event.player, dim = String(player.level.dimension)
  if (dim === INVASION_CONFIG.arenaDim) return
  let tier = Math.floor(Math.random() * 10) + 1
  if (!player.isCreative()) item.count--
  spawnInvasionRift(event.server, dim, Math.floor(player.x) + 3.5, Math.floor(player.y), Math.floor(player.z) + 0.5, tier)
  player.tell(Text.of([Text.darkRed('[Invasion] '), Text.red(`A Tier ${tier} Invasion Rift has torn open right beside you! Step inside within 60 seconds!`)]))
  event.cancel()
})

PlayerEvents.loggedIn(event => {
  let player = event.player
  if (String(player.level.dimension) === INVASION_CONFIG.arenaDim) {
    player.health = player.maxHealth
    player.foodLevel = 20
    player.server.runCommandSilent(`execute in minecraft:overworld run tp ${player.username} 0 100 0`)
    player.server.runCommandSilent(`execute in minecraft:overworld run spreadplayers 0 0 1 5 false ${player.username}`)
    player.tell(Text.of([Text.gold("[Invasion] "), Text.white("You were safely returned from the Invasion Rift.")]))
  }
})

EntityEvents.death(event => {
  if (!activeDuel) return
  if (event.entity.tags.contains(activeDuel.duelTag)) {
    endInvasionDuel(event.server, true, '')
  }
})

EntityEvents.beforeHurt(event => {
  if (!activeDuel) return
  let entity = event.entity
  if (!entity.isPlayer() || String(entity.uuid) !== activeDuel.playerUuid || String(entity.level.dimension) !== INVASION_CONFIG.arenaDim) return
  if (event.damage >= entity.health) {
    event.cancel()
    endInvasionDuel(entity.server, false, 'You were defeated and cast out of the rift')
  }
})

function findSurfaceY(level, bx, startY, bz) {
  for (let dy = 12; dy >= -12; dy--) {
    let y = startY + dy
    let below = String(level.getBlock(bx, y - 1, bz).id)
    let at = String(level.getBlock(bx, y, bz).id)
    let above = String(level.getBlock(bx, y + 1, bz).id)
    if (!below.includes('air') && !below.includes('water') && !below.includes('lava') && at.includes('air') && above.includes('air')) return y
  }
  return startY
}

ServerEvents.tick(event => {
  let server = event.server, tick = server.tickCount
  for (let i = activeRifts.length - 1; i >= 0; i--) {
    let r = activeRifts[i]
    if (tick >= r.expiresAt) { removeRift(server, i); continue }
    if (tick % 4 === 0) {
      server.runCommandSilent(`execute in ${r.dim} run particle minecraft:crimson_spore ${r.x} ${r.y + 1.2} ${r.z} 0.6 0.9 0.6 0.05 12 force`)
      server.runCommandSilent(`execute in ${r.dim} run particle minecraft:soul_fire_flame ${r.x} ${r.y + 1.0} ${r.z} 0.4 0.7 0.4 0.02 5 force`)
      server.runCommandSilent(`execute in ${r.dim} run tp @e[tag=${r.tag}] ${r.x} ${r.y + 1.3} ${r.z} ${(tick * 9) % 360} 0`)
    }
    for (let player of server.players) {
      if (String(player.level.dimension) !== r.dim) continue
      let dx = player.x - r.x, dy = player.y - r.y, dz = player.z - r.z
      if ((dx * dx + dy * dy + dz * dz) <= 2.5) { removeRift(server, i); startInvasionDuel(server, player, r); break }
    }
  }
  if (victoryExit) {
    if (tick >= victoryExit.expiresAt) {
      finishVictoryExit(server)
    } else {
      if (tick % 4 === 0) {
        server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run particle minecraft:happy_villager 0.5 102.0 0.5 0.5 0.8 0.5 0.05 10 force`)
        server.runCommandSilent(`execute in ${INVASION_CONFIG.arenaDim} run tp @e[tag=invasion_exit_core] 0.5 102.2 0.5 ${(tick * 10) % 360} 0`)
      }
      let vp = server.players.find(pl => String(pl.uuid) === victoryExit.playerUuid)
      if (vp && String(vp.level.dimension) === INVASION_CONFIG.arenaDim) {
        let dx = vp.x - 0.5, dy = vp.y - 101.0, dz = vp.z - 0.5
        if ((dx * dx + dy * dy + dz * dz) <= 2.5) finishVictoryExit(server)
      }
    }
  }
  if (activeDuel && tick % 10 === 0) {
    let player = server.players.find(p => String(p.uuid) === activeDuel.playerUuid)
    if (!player) endInvasionDuel(server, false, 'Challenger disconnected')
    else if (tick >= activeDuel.endsAt) endInvasionDuel(server, false, 'Time expired inside the rift')
    else if (tick >= activeDuel.graceUntil) {
      let bosses = server.entities.filter(e => e.tags.contains(activeDuel.duelTag) && e.isAlive())
      if (bosses.length === 0) endInvasionDuel(server, true, '')
    }
  }
  if (tick > 0 && tick % INVASION_CONFIG.checkIntervalTicks === 0 && server.players.length > 0 && Math.random() <= INVASION_CONFIG.naturalSpawnChance) {
    let target = server.players[Math.floor(Math.random() * server.players.length)]
    let dim = String(target.level.dimension)
    if (dim !== INVASION_CONFIG.arenaDim && !dim.includes('raid')) {
      let angle = Math.random() * Math.PI * 2, dist = 12 + Math.random() * 12
      let bx = Math.floor(target.x + Math.cos(angle) * dist), bz = Math.floor(target.z + Math.sin(angle) * dist)
      let ry = findSurfaceY(target.level, bx, Math.floor(target.y), bz)
      let tier = Math.floor(Math.random() * 10) + 1
      spawnInvasionRift(server, dim, bx + 0.5, ry, bz + 0.5, tier)
      server.runCommandSilent(`title ${target.username} title {"text":"INVASION DETECTED","color":"dark_red","bold":true}`)
      server.runCommandSilent(`title ${target.username} subtitle {"text":"A Tier ${tier} Rift tore open nearby!","color":"red"}`)
      target.tell(Text.of([Text.darkRed('[Invasion] '), Text.red(`A Tier ${tier} Invasion Rift has opened near (${bx}, ${ry}, ${bz})! Step inside within 60 seconds!`)]))
    }
  }
})

ServerEvents.commandRegistry(event => {
  const { commands: Commands, arguments: Arguments } = event
  event.register(Commands.literal('invasion').requires(s => s.hasPermission(2)).then(Commands.argument('tier', Arguments.INTEGER.create(event)).executes(ctx => {
    let player = ctx.source.playerOrException, tier = Arguments.INTEGER.getResult(ctx, 'tier')
    spawnInvasionRift(ctx.source.server, String(player.level.dimension), Math.floor(player.x) + 3.5, Math.floor(player.y), Math.floor(player.z) + 0.5, tier)
    player.tell(Text.of([Text.darkRed('[Invasion] '), Text.white(`Spawned Tier ${tier} Invasion Rift!`)]))
    return 1
  })))
})
