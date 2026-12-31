ServerEvents.recipes(event => {
  // 1. Bulk Haunting: Rose Quartz -> Amethyst Shard
  event.custom({
    type: 'create:haunting',
    ingredients: [
      { item: 'create:rose_quartz' }
    ],
    results: [
      { id: 'minecraft:amethyst_shard', count: 2 }
    ]
  }).id('kubejs:haunting/rose_quartz_to_amethyst')

  // 2. Crushing Wheels: Amethyst Shard -> Experience Nuggets
  event.custom({
    type: 'create:crushing',
    processing_time: 150,
    ingredients: [
      { item: 'minecraft:amethyst_shard' }
    ],
    results: [
      { id: 'create:experience_nugget', count: 2 },
      { id: 'create:experience_nugget', chance: 0.5 }
    ]
  }).id('kubejs:crushing/amethyst_to_xp_nugget')

  // 3. Bulk Washing (Splashing): Experience Nuggets -> Cobblemon Exp. Candies
  event.custom({
    type: 'create:splashing',
    ingredients: [
      { item: 'create:experience_nugget' }
    ],
    results: [
      { id: 'cobblemon:exp_candy_xs', count: 2 },
      { id: 'cobblemon:exp_candy_s', chance: 0.35 },
      { id: 'cobblemon:exp_candy_m', chance: 0.1 }
    ]
  }).id('kubejs:splashing/xp_nugget_to_exp_candy')
})
