export default function InventoryStats({ stats }) {
  const cards = [
    { label: 'Computer Labs', value: stats.totalLabs, tone: 'ink' },
    { label: 'Total PCs', value: stats.totalPCs, tone: 'teal' },
    { label: 'Projectors', value: stats.totalProjectors, tone: 'amber' },
    { label: 'Classroom Projectors', value: stats.classroomProjectors, tone: 'slate' },
    { label: 'Switches', value: stats.totalSwitches, tone: 'slate' },
    { label: 'Routers', value: stats.totalRouters, tone: 'slate' },
    { label: 'Need Attention', value: stats.issuesCount, tone: 'rose' },
  ]
  const toneStyles = {
    ink: 'bg-ink-900 text-white',
    teal: 'bg-teal-500 text-white',
    amber: 'bg-amber-500 text-white',
    rose: 'bg-rose-600 text-white',
    slate: 'bg-slate-200 text-ink-900',
  }
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
      {cards.map((c) => (
        <div key={c.label} className={`rounded-xl p-4 ${toneStyles[c.tone]}`}>
          <div className="font-display font-semibold text-2xl">{c.value}</div>
          <div className="text-xs opacity-80 mt-1">{c.label}</div>
        </div>
      ))}
    </div>
  )
}
