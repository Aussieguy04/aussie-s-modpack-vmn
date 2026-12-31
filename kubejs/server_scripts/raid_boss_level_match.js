EntityEvents.spawned('cobblemon:pokemon', event => {
  let entity = event.entity
  if (!entity || !entity.pokemon || !String(event.level.dimension).includes('raid')) return
  let nearest = event.level.getNearestPlayer(entity, 48.0)
  if (!nearest) return
  let maxLvl = 15
  try {
    let Cobblemon = Java.loadClass('com.cobblemon.mod.common.Cobblemon')
    let party = Cobblemon.INSTANCE.getStorage().getParty(nearest.minecraftPlayer || nearest)
    party.forEach(p => { if (p && p.level > maxLvl) maxLvl = p.level })
  } catch (e) {}
  let target = Math.max(10, Math.min(100, maxLvl))
  if (entity.pokemon.level !== target) { entity.pokemon.setLevel(target); entity.pokemon.heal() }
})
