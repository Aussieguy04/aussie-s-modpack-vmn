const Cobblemon = Java.loadClass('com.cobblemon.mod.common.Cobblemon')
const ServerPlayer = Java.loadClass('net.minecraft.server.level.ServerPlayer')
const Mob = Java.loadClass('net.minecraft.world.entity.Mob')

function isInBattle(player) {
  if (!(player instanceof ServerPlayer)) return false
  return Cobblemon.INSTANCE.getBattleRegistry().getBattleByParticipatingPlayer(player) != null
}

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingChangeTargetEvent', event => {
  const newTarget = event.getNewAboutToBeSetTarget()
  if (newTarget != null && isInBattle(newTarget)) {
    event.setCanceled(true)
  }
})

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent', event => {
  const target = event.getEntity()
  if (target != null && isInBattle(target)) {
    event.setCanceled(true)
    return
  }

  const source = event.getSource()
  if (source != null) {
    const attacker = source.actual
    if (attacker != null && isInBattle(attacker)) {
      event.setCanceled(true)
    }
  }
})

ServerEvents.tick(event => {
  if (event.server.tickCount % 5 !== 0) return

  let players = event.server.players
  for (let i = 0; i < players.size(); i++) {
    let player = players.get(i)
    if (isInBattle(player)) {
      player.potionEffects.add('minecraft:invisibility', 15, 0, false, false)

      let mobs = player.level.getEntitiesOfClass(Mob, player.boundingBox.inflate(48.0))
      for (let j = 0; j < mobs.size(); j++) {
        let mob = mobs.get(j)
        let target = mob.getTarget()
        if (target != null && String(target.uuid) === String(player.uuid)) {
          mob.setTarget(null)
          mob.setLastHurtByMob(null)
        }
      }
    }
  }
})
