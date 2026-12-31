const MONSTER_SPAWN_CHANCE = 0.25
const MAX_MONSTERS_PER_PLAYER = 25

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.MobSpawnEvent$PositionCheck', event => {
  try {
    let entity = event.getEntity()
    if (!entity || !entity.isMonster()) return

    let spawnType = String(event.getSpawnType())
    if (spawnType !== 'NATURAL' && spawnType !== 'CHUNK_GENERATION') return

    let Result = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobSpawnEvent$PositionCheck$Result')
    if (Math.random() > MONSTER_SPAWN_CHANCE) {
      event.setResult(Result.FAIL)
      return
    }

    let lvl = event.getLevel().getLevel()
    let nearest = lvl.getNearestPlayer(entity, 96.0)
    if (nearest) {
      let count = 0
      let nearby = lvl.getEntities(nearest, nearest.getBoundingBox().inflate(64.0))
      for (let i = 0; i < nearby.size(); i++) {
        let e = nearby.get(i)
        if (e && e.isMonster() && ++count >= MAX_MONSTERS_PER_PLAYER) {
          event.setResult(Result.FAIL)
          return
        }
      }
    }
  } catch (err) {}
})
