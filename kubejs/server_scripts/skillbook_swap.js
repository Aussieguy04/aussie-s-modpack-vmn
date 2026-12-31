ServerEvents.recipes(event => {
  const skills = [
    'epicfight:adaptive_skin',
    'epicfight:adrenaline_fiend',
    'epicfight:berserker',
    'epicfight:bonebreaker',
    'epicfight:catharsis',
    'epicfight:death_harvest',
    'epicfight:demolition_leap',
    'epicfight:emergency_escape',
    'epicfight:endurance',
    'epicfight:forbidden_strength',
    'epicfight:guard',
    'epicfight:hypervitality',
    'epicfight:impact_guard',
    'epicfight:meteor_slam',
    'epicfight:parrying',
    'epicfight:phantom_ascent',
    'epicfight:revelation',
    'epicfight:roll',
    'epicfight:stamina_pillager',
    'epicfight:step',
    'epicfight:swordmaster',
    'epicfight:technician',
    'epicfight:vengeance'
  ]

  skills.forEach(targetSkill => {
    event.stonecutting(
      Item.of(`epicfight:skillbook[epicfight:skill="${targetSkill}"]`),
      'epicfight:skillbook'
    )
  })
})
