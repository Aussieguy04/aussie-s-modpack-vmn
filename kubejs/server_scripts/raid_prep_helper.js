const lastPlayerDim = {}

ServerEvents.tick(event => {
  if (event.server.tickCount % 10 !== 0) return
  for (let player of event.server.players) {
    let uuid = String(player.uuid)
    let dim = String(player.level.dimension)
    let prevDim = lastPlayerDim[uuid]
    lastPlayerDim[uuid] = dim

    if (!prevDim || prevDim === dim) continue
    if (!dim.includes('raid')) continue

    player.server.scheduleInTicks(20, () => {
      let px = Math.floor(player.x), py = Math.floor(player.y), pz = Math.floor(player.z)
      let pcX = px - 2, pcZ = pz + 2, healX = px - 3, healZ = pz + 2
      player.server.runCommandSilent(`execute in ${dim} run setblock ${pcX} ${py} ${pcZ} cobblemon:pc[facing=east,part=bottom,on=true] replace`)
      player.server.runCommandSilent(`execute in ${dim} run setblock ${pcX} ${py + 1} ${pcZ} cobblemon:pc[facing=east,part=top,on=true] replace`)
      player.server.runCommandSilent(`execute in ${dim} run setblock ${healX} ${py} ${healZ} cobblemon:healing_machine[facing=east,charge_level=5] replace`)
      player.tell(Text.aqua('Raid Prep: ') + Text.white('A functional PC and fully charged Healer have been placed nearby!'))
    })
  }
})

BlockEvents.rightClicked('cobblemon:pc', event => {
  let dim = String(event.level.dimension)
  if (!dim.includes('raid') || String(event.hand) !== 'MAIN_HAND') return
  let player = event.player
  try {
    let Cobblemon = Java.loadClass('com.cobblemon.mod.common.Cobblemon')
    let PCLinkManager = Java.loadClass('com.cobblemon.mod.common.api.storage.pc.link.PCLinkManager')
    let OpenPCPacket = Java.loadClass('com.cobblemon.mod.common.net.messages.client.storage.pc.OpenPCPacket')
    let sp = player.minecraftPlayer || player
    let pc = Cobblemon.INSTANCE.getStorage().getPC(sp)
    PCLinkManager.INSTANCE.addLink(new (Java.loadClass('com.cobblemon.mod.common.api.storage.pc.link.PermissivePCLink'))(pc, sp.getUUID()))
    sp.connection.send(new OpenPCPacket(pc.getUuid()))
  } catch (e) {
    player.server.runCommandSilent(`execute as ${player.username} run pc`)
  }
})
