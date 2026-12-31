const SHOP_CATEGORIES = {
  packs: { slot: 11, icon: 'cobblemon-cards:booster_pack', title: 'Packs & Balls', desc: 'Card Packs & Poké Balls', items: [
    { slot: 10, item: 'cobblemon-cards:booster_pack', count: 1, coin: 'numismatics:spur', coinName: 'Spurs', cost: 15, sellable: false },
    { slot: 11, item: 'cobblemon-cards:booster_pack', count: 4, coin: 'numismatics:cog', coinName: 'Cog', cost: 1, sellable: false },
    { slot: 12, item: 'cobblemon:ultra_ball', count: 16, coin: 'numismatics:spur', coinName: 'Spurs', cost: 20, sellable: false },
    { slot: 13, item: 'cobblemon:quick_ball', count: 8, coin: 'numismatics:spur', coinName: 'Spurs', cost: 20, sellable: false },
    { slot: 14, item: 'cobblemon:dusk_ball', count: 8, coin: 'numismatics:spur', coinName: 'Spurs', cost: 20, sellable: false },
    { slot: 16, item: 'cobblemon:master_ball', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 15, sellable: true, sellCoin: 'numismatics:cog', sellCoinName: 'Cogs', sellValue: 12 }
  ]},
  xp: { slot: 12, icon: 'cobblemon:rare_candy', title: 'XP & Candies', desc: 'Candies & PP Boosters', items: [
    { slot: 10, item: 'cobblemon:exp_candy_m', count: 8, coin: 'numismatics:spur', coinName: 'Spurs', cost: 15, sellable: false },
    { slot: 11, item: 'cobblemon:exp_candy_l', count: 4, coin: 'numismatics:spur', coinName: 'Spurs', cost: 20, sellable: false },
    { slot: 12, item: 'cobblemon:exp_candy_xl', count: 2, coin: 'numismatics:spur', coinName: 'Spurs', cost: 30, sellable: false },
    { slot: 13, item: 'cobblemon:rare_candy', count: 3, coin: 'numismatics:spur', coinName: 'Spurs', cost: 25, sellable: false },
    { slot: 15, item: 'cobblemon:pp_up', count: 1, coin: 'numismatics:spur', coinName: 'Spurs', cost: 35, sellable: false },
    { slot: 16, item: 'cobblemon:pp_max', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false }
  ]},
  training: { slot: 13, icon: 'cobblemon:protein', title: 'IV & EV Training', desc: 'Vitamins & Ability Items', items: [
    { slot: 1, item: 'cobblemon:hp_up', count: 2, coin: 'numismatics:spur', coinName: 'Spurs', cost: 25, sellable: false },
    { slot: 2, item: 'cobblemon:protein', count: 2, coin: 'numismatics:spur', coinName: 'Spurs', cost: 25, sellable: false },
    { slot: 3, item: 'cobblemon:iron', count: 2, coin: 'numismatics:spur', coinName: 'Spurs', cost: 25, sellable: false },
    { slot: 5, item: 'cobblemon:calcium', count: 2, coin: 'numismatics:spur', coinName: 'Spurs', cost: 25, sellable: false },
    { slot: 6, item: 'cobblemon:zinc', count: 2, coin: 'numismatics:spur', coinName: 'Spurs', cost: 25, sellable: false },
    { slot: 7, item: 'cobblemon:carbos', count: 2, coin: 'numismatics:spur', coinName: 'Spurs', cost: 25, sellable: false },
    { slot: 12, item: 'cobblemon:ability_capsule', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 5, sellable: true, sellCoin: 'numismatics:cog', sellCoinName: 'Cogs', sellValue: 4 },
    { slot: 14, item: 'cobblemon:ability_patch', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 10, sellable: true, sellCoin: 'numismatics:cog', sellCoinName: 'Cogs', sellValue: 8 }
  ]},
  held: { slot: 14, icon: 'cobblemon:leftovers', title: 'Held Items', desc: 'Battle Held Items', items: [
    { slot: 1, item: 'cobblemon:leftovers', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 5, sellable: false },
    { slot: 2, item: 'cobblemon:life_orb', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 5, sellable: false },
    { slot: 3, item: 'cobblemon:focus_sash', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 5, sellable: false },
    { slot: 4, item: 'cobblemon:assault_vest', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 5, sellable: false },
    { slot: 5, item: 'cobblemon:rocky_helmet', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 5, sellable: false },
    { slot: 6, item: 'cobblemon:heavy_duty_boots', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 5, sellable: false },
    { slot: 12, item: 'cobblemon:choice_band', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 5, sellable: false },
    { slot: 13, item: 'cobblemon:choice_specs', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 5, sellable: false },
    { slot: 14, item: 'cobblemon:choice_scarf', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 5, sellable: false }
  ]},
  mints: { slot: 15, icon: 'cobblemon:adamant_mint', title: 'Nature Mints', desc: 'Competitive Nature Mints', items: [
    { slot: 0, item: 'cobblemon:adamant_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false },
    { slot: 1, item: 'cobblemon:modest_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false },
    { slot: 2, item: 'cobblemon:jolly_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false },
    { slot: 3, item: 'cobblemon:timid_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false },
    { slot: 4, item: 'cobblemon:bold_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false },
    { slot: 5, item: 'cobblemon:calm_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false },
    { slot: 6, item: 'cobblemon:impish_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false },
    { slot: 7, item: 'cobblemon:careful_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false },
    { slot: 8, item: 'cobblemon:naive_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false },
    { slot: 9, item: 'cobblemon:hasty_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false },
    { slot: 10, item: 'cobblemon:brave_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false },
    { slot: 11, item: 'cobblemon:quiet_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false },
    { slot: 12, item: 'cobblemon:relaxed_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false },
    { slot: 13, item: 'cobblemon:sassy_mint', count: 1, coin: 'numismatics:cog', coinName: 'Cogs', cost: 2, sellable: false }
  ]}
}
let pendingShopPlacers = {}, activeChestShops = {}
function getDimName(l) { try { return String(l.dimension().location()) } catch (e) { return String(l.dimension) } }
function getShopList(s) { if (!s.persistentData.contains('server_shops')) s.persistentData.put('server_shops', []); return s.persistentData.getList('server_shops', 8) }
function isServerShop(s, k) { let l = getShopList(s); for (let i = 0; i !== l.size(); i++) if (String(l.getString(i)) === k) return true; return false }
function addServerShop(s, k) { if (!isServerShop(s, k)) getShopList(s).add(Java.loadClass('net.minecraft.nbt.StringTag').valueOf(k)) }
function removeServerShop(s, k) { let l = getShopList(s); for (let i = 0; i !== l.size(); i++) if (String(l.getString(i)) === k) { l.remove(i); return } }
function safeItem(id, c) { let it = Item.of(id, c || 1); if (it.isEmpty()) { let f = Item.of('minecraft:paper', c || 1); f.setCustomName(Text.red(id).italic(false)); return f } return it }
function applyLore(st, lines) { try { st.set('minecraft:lore', lines) } catch (e) {} return st }
function getServerShopBlockItem() {
  let st = Item.of('numismatics:vendor')
  st.setCustomName(Text.gold('Server Shop').italic(false))
  return applyLore(st, [Text.gray('Place down and Right-Click to open').italic(false), Text.gray('Left-Click to Buy | Right-Click to Sell rare items').italic(false)])
}
function renderShopPage(be, catKey) {
  let glass = Item.of('minecraft:gray_stained_glass_pane'); glass.setCustomName(Text.darkGray(' '))
  for (let i = 0; i !== 27; i++) be.setItem(i, glass.copy())
  if (!catKey) {
    Object.keys(SHOP_CATEGORIES).forEach(k => {
      let c = SHOP_CATEGORIES[k], ic = safeItem(c.icon, 1)
      ic.setCustomName(Text.gold(c.title).italic(false))
      applyLore(ic, [Text.gray(c.desc).italic(false), Text.green('Click to browse!').italic(false)])
      be.setItem(c.slot, ic)
    }); return
  }
  let cat = SHOP_CATEGORIES[catKey]; if (!cat) return
  cat.items.forEach(e => {
    let d = safeItem(e.item, e.count)
    let lore = [Text.yellow(`Buy Price: ${e.cost} ${e.coinName}`).italic(false), Text.green('Left-Click to Buy').italic(false)]
    if (e.sellable) { lore.push(Text.aqua(`Sell Value (80%): ${e.sellValue} ${e.sellCoinName}`).italic(false)); lore.push(Text.gold('Right-Click to Sell').italic(false)) }
    else lore.push(Text.darkGray('Not sellable').italic(false))
    applyLore(d, lore); be.setItem(e.slot, d)
  })
  let back = Item.of('minecraft:arrow', 1); back.setCustomName(Text.red('Back to Categories').italic(false)); be.setItem(26, back)
}
function openChestShop(player, level, pos) {
  let bx = pos.getX(), by = (pos.getY() - 2 >= -63) ? (pos.getY() - 2) : (pos.getY() + 3), bz = pos.getZ(), dim = getDimName(level)
  let blk = player.level.getBlock(bx, by, bz), oldBlock = String(blk.id)
  if (oldBlock === 'minecraft:chest') { let ob = blk.entity; if (ob) for (let i = 0; i !== 27; i++) ob.setItem(i, Item.empty); oldBlock = 'minecraft:air' }
  blk.set('minecraft:chest')
  let be = player.level.getBlock(bx, by, bz).entity; if (!be) return
  renderShopPage(be, null); player.openMenu(be)
  player.server.runCommandSilent(`execute in ${dim} run stopsound @a[x=${bx},y=${by},z=${bz},distance=..20] block minecraft:block.chest.open`)
  activeChestShops[String(player.uuid)] = { containerId: player.containerMenu.containerId, be: be, dim: dim, bx: bx, by: by, bz: bz, oldBlock: oldBlock, category: null }
}
ServerEvents.tick(event => {
  event.server.players.forEach(player => {
    let uuid = String(player.uuid), state = activeChestShops[uuid]; if (!state) return
    let menu = player.containerMenu
    if (!menu || menu.containerId !== state.containerId) {
      for (let i = 0; i !== 27; i++) state.be.setItem(i, Item.empty)
      player.server.runCommandSilent(`execute in ${state.dim} run setblock ${state.bx} ${state.by} ${state.bz} ${state.oldBlock} replace`)
      player.server.runCommandSilent(`execute in ${state.dim} run stopsound @a[x=${state.bx},y=${state.by},z=${state.bz},distance=..20] block minecraft:block.chest.close`)
      delete activeChestShops[uuid]; return
    }
    let carried = menu.getCarried(), changed = false
    if (!state.category) {
      for (let i = 0; i !== 27; i++) {
        let cur = state.be.getItem(i), mk = Object.keys(SHOP_CATEGORIES).find(k => SHOP_CATEGORIES[k].slot === i)
        if (!mk) { if (String(cur.id) !== 'minecraft:gray_stained_glass_pane') changed = true; continue }
        let c = SHOP_CATEGORIES[mk]
        if (String(cur.id) !== c.icon || cur.count !== 1) { state.category = mk; changed = true; player.server.runCommandSilent(`execute as ${player.username} at @s run playsound minecraft:ui.button.click player @s ~ ~ ~ 0.6 1.2`); break }
      }
    } else {
      let cat = SHOP_CATEGORIES[state.category]
      for (let i = 0; i !== 27; i++) {
        let cur = state.be.getItem(i)
        if (i === 26) { if (String(cur.id) !== 'minecraft:arrow' || cur.count !== 1) { state.category = null; changed = true; player.server.runCommandSilent(`execute as ${player.username} at @s run playsound minecraft:ui.button.click player @s ~ ~ ~ 0.6 0.9`); break } continue }
        let e = cat.items.find(x => x.slot === i)
        if (!e) { if (String(cur.id) !== 'minecraft:gray_stained_glass_pane') changed = true; continue }
        if (String(cur.id) !== e.item || cur.count !== e.count) {
          let isRight = (cur.count !== 0); changed = true
          if (isRight) {
            if (!e.sellable) { player.tell(Text.red('This item cannot be sold back to the shop.')); player.server.runCommandSilent(`execute as ${player.username} at @s run playsound minecraft:entity.villager.no player @s ~ ~ ~`); continue }
            let tot = 0; player.inventory.allItems.forEach(inv => { if (String(inv.id) === e.item) tot += inv.count })
            if (tot - e.count !== Math.abs(tot - e.count)) { player.tell(Text.red(`You need ${e.count}x `).append(Item.of(e.item).displayName).append(Text.red(' to sell!'))); player.server.runCommandSilent(`execute as ${player.username} at @s run playsound minecraft:entity.villager.no player @s ~ ~ ~`) }
            else {
              let rem = e.count; player.inventory.allItems.forEach(inv => { if (rem && String(inv.id) === e.item) { let tk = Math.min(inv.count, rem); inv.count -= tk; rem -= tk } })
              player.give(Item.of(e.sellCoin, e.sellValue)); player.server.runCommandSilent(`execute as ${player.username} at @s run playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~`)
              player.tell(Text.aqua(`Sold ${e.count}x `).append(Item.of(e.item).displayName).append(Text.gray(` for ${e.sellValue} ${e.sellCoinName}!`)))
            }
          } else {
            let tot = 0; player.inventory.allItems.forEach(inv => { if (String(inv.id) === e.coin) tot += inv.count })
            if (tot - e.cost !== Math.abs(tot - e.cost)) { player.tell(Text.red(`Not enough ${e.coinName}! You need ${e.cost} ${e.coinName}.`)); player.server.runCommandSilent(`execute as ${player.username} at @s run playsound minecraft:entity.villager.no player @s ~ ~ ~`) }
            else {
              let rem = e.cost; player.inventory.allItems.forEach(inv => { if (rem && String(inv.id) === e.coin) { let tk = Math.min(inv.count, rem); inv.count -= tk; rem -= tk } })
              player.give(Item.of(e.item, e.count)); player.server.runCommandSilent(`execute as ${player.username} at @s run playsound minecraft:entity.experience_orb.pickup player @s ~ ~ ~`)
              player.tell(Text.green(`Purchased ${e.count}x `).append(Item.of(e.item).displayName).append(Text.gray(` for ${e.cost} ${e.coinName}!`)))
            }
          }
        }
      }
    }
    let scrubbed = false
    player.inventory.allItems.forEach(inv => { if (!inv.isEmpty()) { let r = String(inv.components || inv.nbt || ''); if (r.includes('Left-Click to Buy') || r.includes('Click to browse!')) { inv.count = 0; scrubbed = true } } })
    if (!carried.isEmpty() || changed || scrubbed) { renderShopPage(state.be, state.category); menu.setCarried(Item.empty); menu.broadcastFullState(); player.inventoryMenu.broadcastFullState() }
  })
})
ServerEvents.recipes(e => { e.shaped(getServerShopBlockItem(), ['GEG', 'EVE', 'GEG'], { G: 'minecraft:gold_ingot', E: 'minecraft:emerald', V: 'numismatics:vendor' }) })
ItemEvents.rightClicked('numismatics:vendor', e => { let it = e.item; if (it && (it.customName ? String(it.customName.string) : String(it.hoverName.string)).includes('Server Shop')) pendingShopPlacers[String(e.player.uuid)] = Date.now() })
BlockEvents.placed('numismatics:vendor', e => {
  let p = e.player; if (!p) return; let u = String(p.uuid), pt = pendingShopPlacers[u] || 0; delete pendingShopPlacers[u]
  let hn = p.mainHandItem ? String(p.mainHandItem.hoverName.string) : ''
  if ((Date.now() - pt) - 1000 === Math.abs((Date.now() - pt) - 1000) && !hn.includes('Server Shop')) return
  addServerShop(e.server, `${getDimName(e.level)}:${e.block.pos.x},${e.block.pos.y},${e.block.pos.z}`); p.tell(Text.green('Placed Server Shop! Right-Click anytime to open.'))
})
NativeEvents.onEvent('HIGHEST', 'net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$LeftClickBlock', e => {
  let l = e.getLevel(); if (l.isClientSide()) return; let p = e.getEntity(); if (!p || !p.isCrouching()) return; let pos = e.getPos()
  if (String(l.getBlock(pos.getX(), pos.getY(), pos.getZ()).id) !== 'numismatics:vendor') return
  let k = `${getDimName(l)}:${pos.getX()},${pos.getY()},${pos.getZ()}`; if (!isServerShop(p.server, k)) return
  e.setCanceled(true); removeServerShop(p.server, k); l.getBlock(pos.getX(), pos.getY(), pos.getZ()).set('minecraft:air'); l.getBlock(pos.getX(), pos.getY(), pos.getZ()).popItem(getServerShopBlockItem())
})
NativeEvents.onEvent('HIGHEST', 'net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickBlock', e => {
  let l = e.getLevel(); if (l.isClientSide()) return; let pos = e.getPos()
  if (String(l.getBlock(pos.getX(), pos.getY(), pos.getZ()).id) !== 'numismatics:vendor') return
  let p = e.getEntity(); if (!isServerShop(p.server, `${getDimName(l)}:${pos.getX()},${pos.getY()},${pos.getZ()}`)) return
  let TriState = Java.loadClass('net.neoforged.neoforge.common.util.TriState')
  e.setUseBlock(TriState.FALSE); e.setUseItem(TriState.FALSE); e.setCanceled(true)
  if (String(e.getHand()) === 'MAIN_HAND') openChestShop(p, l, pos)
})
