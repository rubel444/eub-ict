export function inventoryStats(assets, labs) {
  const byType = (type) => assets.filter((a) => a.type === type).length
  const classroomProjectors = assets.filter((a) => a.type === 'Projector' && a.locationType === 'Classroom').length
  return {
    totalLabs: labs.length,
    totalPCs: byType('PC'),
    totalProjectors: byType('Projector'),
    classroomProjectors,
    totalSwitches: byType('Switch'),
    totalRouters: byType('Router'),
    totalAssets: assets.length,
    workingCount: assets.filter((a) => a.status === 'Working').length,
    issuesCount: assets.filter((a) => a.status !== 'Working').length,
  }
}

export function nextAssetId(assets) {
  const nums = assets.map((a) => parseInt(a.assetId.replace('AST-', ''), 10)).filter((n) => !isNaN(n))
  const next = nums.length ? Math.max(...nums) + 1 : 1
  return `AST-${String(next).padStart(4, '0')}`
}
