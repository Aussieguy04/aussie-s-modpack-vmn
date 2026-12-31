const MAILBOX_FILE = 'world/data/resource_mailbox.json'

function loadMailboxData() {
  let data = JsonIO.read(MAILBOX_FILE)
  if (!data) data = {}
  if (!data.pendingGraves) data.pendingGraves = {}
  if (!data.mailbox) data.mailbox = {}
  return data
}

function saveMailboxData(data) {
  JsonIO.write(MAILBOX_FILE, data)
}

// 1. Record items when a player dies inside the Resource World
EntityEvents.death('minecraft:player', event => {
  const player = event.player
  const dim = String(player.level.dimension)
  if (!dim.startsWith('resource_world:')) return

  const uuid = String(player.uuid)
  const items = []

  // Snapshot main inventory, armor, and offhand (Accessories/Backpacks are already kept by keep_accessories.js)
  const inv = player.inventory
  for (let i = 0; i < inv.getContainerSize(); i++) {
    let stack = inv.getItem(i)
    if (!stack.isEmpty()) {
      items.push(stack.save(player.registryAccess()).toString())
    }
  }

  if (items.length === 0) return

  const data = loadMailboxData()
  if (!data.pendingGraves[uuid]) data.pendingGraves[uuid] = []

  data.pendingGraves[uuid].push({
    name: String(player.username),
    dim: dim,
    x: Math.floor(player.x),
    y: Math.floor(player.y),
    z: Math.floor(player.z),
    items: items
  })
  saveMailboxData(data)

  player.tell(Text.gold('[Lost & Found] ').append(Text.gray('Your Resource World grave is insured! If you do not claim it before the 3:20 AM reset, its items will be sent to your /mailbox.')))
})

// 2. Remove pending entry if the player breaks their gravestone before reset
BlockEvents.broken(event => {
  const dim = String(event.level.dimension)
  if (!dim.startsWith('resource_world:')) return
  if (!String(event.block.id).includes('gravestone')) return

  const bx = event.block.x
  const by = event.block.y
  const bz = event.block.z
  const data = loadMailboxData()
  let changed = false

  Object.keys(data.pendingGraves).forEach(uuid => {
    let list = data.pendingGraves[uuid]
    let filtered = list.filter(g => {
      let near = g.dim === dim && Math.abs(g.x - bx) <= 3 && Math.abs(g.y - by) <= 3 && Math.abs(g.z - bz) <= 3
      if (near) changed = true
      return !near
    })
    if (filtered.length > 0) {
      data.pendingGraves[uuid] = filtered
    } else {
      delete data.pendingGraves[uuid]
    }
  })

  if (changed) saveMailboxData(data)
})

// 3. Notify players on login if they have items waiting in /mailbox
PlayerEvents.loggedIn(event => {
  const player = event.player
  const uuid = String(player.uuid)
  const data = loadMailboxData()
  const mail = data.mailbox[uuid]

  if (mail && mail.length > 0) {
    player.tell(Text.gold('[Lost & Found] ').append(Text.green(`You have ${mail.length} rescued item stack(s) waiting! Type `)).append(Text.yellow('/mailbox')).append(Text.green(' to claim them.')))
  }
})

// 4. Register /mailbox (for all players) and /rescuegraves (for console / reset script)
ServerEvents.commandRegistry(event => {
  const { commands: Commands } = event

  event.register(
    Commands.literal('mailbox')
      .executes(ctx => {
        const player = ctx.source.playerOrException
        const uuid = String(player.uuid)
        const data = loadMailboxData()
        const mail = data.mailbox[uuid]

        if (!mail || mail.length === 0) {
          player.tell(Text.gold('[Lost & Found] ').append(Text.gray('Your mailbox is empty.')))
          return 1
        }

        const reg = player.registryAccess()
        let claimed = 0
        mail.forEach(nbtStr => {
          let tag = NBT.compoundTag(nbtStr)
          let stack = Item.of(tag, reg)
          if (!stack.isEmpty()) {
            player.give(stack)
            claimed++
          }
        })

        delete data.mailbox[uuid]
        saveMailboxData(data)
        player.tell(Text.gold('[Lost & Found] ').append(Text.green(`Claimed ${claimed} item stack(s) from your mailbox!`)))
        return 1
      })
  )

  event.register(
    Commands.literal('rescuegraves')
      .requires(src => src.hasPermission(2))
      .executes(ctx => {
        const data = loadMailboxData()
        const uuids = Object.keys(data.pendingGraves)
        if (uuids.length === 0) {
          ctx.source.sendSuccess(() => Text.literal('No unclaimed Resource World graves to rescue.'), false)
          return 1
        }

        let totalStacks = 0
        uuids.forEach(uuid => {
          if (!data.mailbox[uuid]) data.mailbox[uuid] = []
          data.pendingGraves[uuid].forEach(grave => {
            // Clear gravestone block in the old world before wipe to prevent duplication
            ctx.source.server.runCommandSilent(`execute in ${grave.dim} run fill ${grave.x - 2} ${grave.y - 2} ${grave.z - 2} ${grave.x + 2} ${grave.y + 2} ${grave.z + 2} minecraft:air replace #minecraft:all_signs`)
            grave.items.forEach(itemStr => {
              data.mailbox[uuid].push(itemStr)
              totalStacks++
            })
          })
          delete data.pendingGraves[uuid]
        })

        saveMailboxData(data)
        ctx.source.server.tell(Text.gold('[Lost & Found] ').append(Text.yellow(`Rescued ${totalStacks} item stack(s) from unclaimed Resource World graves! Type /mailbox to claim.`)))
        return 1
      })
  )
})
