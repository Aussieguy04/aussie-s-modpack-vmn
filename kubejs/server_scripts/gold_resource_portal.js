const warmingPortals = {};

function getDimLevel(server, dimName) {
  let found = null;
  server.allLevels.forEach(lvl => {
    if (String(lvl.dimension).includes(dimName)) {
      found = lvl;
    }
  });
  return found;
}

function findSurfaceY(level, x, z) {
  if (!level) return 70;
  for (let y = 319; y >= -60; y--) {
    let blk = level.getBlock(x, y, z);
    let id = blk.id;
    if (!id.startsWith('minecraft:air') &&
        !id.startsWith('minecraft:cave_air') &&
        !id.startsWith('minecraft:void_air') &&
        !id.startsWith('minecraft:end_gateway') &&
        !id.startsWith('minecraft:light') &&
        !id.endsWith('_leaves')) {
      return y + 1;
    }
  }
  return 70;
}

BlockEvents.rightClicked('minecraft:gold_block', event => {
  const item = event.item;
  const block = event.block;
  const level = event.level;
  const player = event.player;
  if (item.id !== 'minecraft:flint_and_steel') return;
  if (String(event.facing).toLowerCase() !== 'up') return;

  const axes = [[1, 0], [0, 1]];
  let dx = 0;
  let dz = 0;

  const getRel = (ox, oy) => block.offset(ox * dx, oy, ox * dz);
  const isGold = (ox, oy) => getRel(ox, oy).id.startsWith('minecraft:gold_block');
  const isAir = (ox, oy) =>
    getRel(ox, oy).id.startsWith('minecraft:air') ||
    getRel(ox, oy).id.startsWith('minecraft:fire') ||
    getRel(ox, oy).id.startsWith('minecraft:light') ||
    getRel(ox, oy).id.startsWith('minecraft:end_gateway');

  for (let i = 0; i < axes.length; i++) {
    dx = axes[i][0];
    dz = axes[i][1];

    for (let s = 0; s < 2; s++) {
      let shift = s === 0 ? 0 : -1;
      let validFrame =
        isGold(shift, 0) && isGold(shift + 1, 0) &&
        isGold(shift, 4) && isGold(shift + 1, 4) &&
        isGold(shift - 1, 1) && isGold(shift - 1, 2) && isGold(shift - 1, 3) &&
        isGold(shift + 2, 1) && isGold(shift + 2, 2) && isGold(shift + 2, 3) &&
        isAir(shift, 1) && isAir(shift + 1, 1) &&
        isAir(shift, 2) && isAir(shift + 1, 2) &&
        isAir(shift, 3) && isAir(shift + 1, 3);

      if (validFrame) {
        for (let x = shift; x <= shift + 1; x++) {
          for (let y = 1; y <= 3; y++) {
            getRel(x, y).set('minecraft:end_gateway');
          }
        }
        level.server.runCommandSilent(`execute at ${player.username} run playsound minecraft:block.portal.trigger block @a ${block.x} ${block.y + 1} ${block.z} 1 1`);
        const isMining = String(level.dimension).includes('resource_world:mining');
        player.tell(isMining ? '§6Return portal ignited!' : '§6Mining portal ignited!');
        event.cancel();
        return;
      }
    }
  }
});

BlockEvents.broken('minecraft:gold_block', event => {
  const b = event.block;
  for (let ox = -2; ox <= 2; ox++) {
    for (let oy = -3; oy <= 3; oy++) {
      for (let oz = -2; oz <= 2; oz++) {
        let target = b.offset(ox, oy, oz);
        if (target.id.startsWith('minecraft:end_gateway') || target.id.startsWith('minecraft:light')) {
          target.set('minecraft:air');
        }
      }
    }
  }
});

ServerEvents.tick(event => {
  const server = event.server;
  if (server.tickCount % 5 !== 0) return;

  const pData = server.persistentData;

  server.players.forEach(player => {
    let uname = player.username;

    if (warmingPortals[uname]) {
      let job = warmingPortals[uname];
      job.ticks += 5;

      let targetLevel = getDimLevel(server, job.fullDim);
      let probeId = targetLevel ? targetLevel.getBlock(job.x, 64, job.z).id : '';
      let chunkReady = targetLevel && !probeId.startsWith('minecraft:void_air') && job.ticks >= 15;

      if (chunkReady || job.ticks >= 50) {
        delete warmingPortals[uname];

        let tx = job.x;
        let tz = job.z;
        let destY = job.exactY !== null ? job.exactY : findSurfaceY(targetLevel, tx, tz);

        if (job.toMining && targetLevel) {
          let pZ = tz - 2;
          for (let ox = -5; ox <= 6; ox++) {
            for (let oz = -6; oz <= 6; oz++) {
              targetLevel.getBlock(tx + ox, destY - 1, pZ + oz).set('minecraft:stone_bricks');
              for (let oy = 0; oy <= 5; oy++) {
                targetLevel.getBlock(tx + ox, destY + oy, pZ + oz).set('minecraft:air');
              }
            }
          }

          for (let x = -1; x <= 2; x++) {
            targetLevel.getBlock(tx + x, destY, pZ).set('minecraft:gold_block');
            targetLevel.getBlock(tx + x, destY + 4, pZ).set('minecraft:gold_block');
          }
          for (let y = 1; y <= 3; y++) {
            targetLevel.getBlock(tx - 1, destY + y, pZ).set('minecraft:gold_block');
            targetLevel.getBlock(tx + 2, destY + y, pZ).set('minecraft:gold_block');
            targetLevel.getBlock(tx, destY + y, pZ).set('minecraft:end_gateway');
            targetLevel.getBlock(tx + 1, destY + y, pZ).set('minecraft:end_gateway');
          }
        }

        server.runCommandSilent(`execute in ${job.fullDim} run tp ${uname} ${tx + 0.5} ${destY} ${tz + 0.5}`);
        server.runCommandSilent(`effect give ${uname} minecraft:slow_falling 3 0 true`);
        server.runCommandSilent(`execute in ${job.fullDim} run forceload remove ${tx - 16} ${tz - 16} ${tx + 16} ${tz + 16}`);
      } else {
        server.runCommandSilent(`title ${uname} actionbar "§6Loading destination terrain..."`);
      }
      return;
    }

    let level = player.level;
    let isMining = String(level.dimension).includes('resource_world:mining');
    let py = Math.floor(player.y);

    let xs = [Math.floor(player.x - 0.45), Math.floor(player.x + 0.45)];
    let zs = [Math.floor(player.z - 0.45), Math.floor(player.z + 0.45)];
    let portalBlock = null;

    for (let xi = 0; xi < 2; xi++) {
      for (let zi = 0; zi < 2; zi++) {
        let blk = level.getBlock(xs[xi], py, zs[zi]);
        if (blk.id.startsWith('minecraft:end_gateway')) {
          portalBlock = blk;
          break;
        }
      }
      if (portalBlock) break;
    }

    if (portalBlock) {
      let dx = player.x - (portalBlock.x + 0.5);
      let dz = player.z - (portalBlock.z + 0.5);
      let safeX = portalBlock.x + 0.5;
      let safeZ = portalBlock.z + 0.5;
      if (Math.abs(dx) >= Math.abs(dz)) {
        safeX += dx >= 0 ? 2.0 : -2.0;
      } else {
        safeZ += dz >= 0 ? 2.0 : -2.0;
      }

      let key = `portal_link_${uname}`;

      if (isMining) {
        let destX = Math.floor(portalBlock.x * 10);
        let destZ = Math.floor(portalBlock.z * 10);
        let exactY = null;

        if (pData.contains(key)) {
          let link = pData.getCompound(key);
          let mX = link.getInt('miningX');
          let mZ = link.getInt('miningZ');
          if (Math.abs(portalBlock.x - mX) <= 32 && Math.abs(portalBlock.z - mZ) <= 32) {
            destX = link.getInt('overworldX');
            destZ = link.getInt('overworldZ');
            exactY = link.getInt('overworldY');
          }
          pData.remove(key);
        }

        destX = Math.max(-9950, Math.min(9950, destX));
        destZ = Math.max(-9950, Math.min(9950, destZ));

        server.runCommandSilent(`execute in minecraft:overworld run forceload add ${destX - 16} ${destZ - 16} ${destX + 16} ${destZ + 16}`);
        server.runCommandSilent(`title ${uname} actionbar "§6Loading destination terrain..."`);

        warmingPortals[uname] = {
          toMining: false,
          fullDim: 'minecraft:overworld',
          x: destX,
          z: destZ,
          exactY: exactY,
          ticks: 0
        };
      } else {
        let destX = Math.floor(portalBlock.x / 10);
        let destZ = Math.floor(portalBlock.z / 10);

        pData.put(key, {
          overworldX: Math.floor(safeX),
          overworldY: py,
          overworldZ: Math.floor(safeZ),
          miningX: destX,
          miningZ: destZ - 2
        });

        server.runCommandSilent(`execute in resource_world:mining run forceload add ${destX - 16} ${destZ - 16} ${destX + 16} ${destZ + 16}`);
        server.runCommandSilent(`title ${uname} actionbar "§6Loading destination terrain..."`);

        warmingPortals[uname] = {
          toMining: true,
          fullDim: 'resource_world:mining',
          x: destX,
          z: destZ,
          exactY: null,
          ticks: 0
        };
      }
    }
  });
});
