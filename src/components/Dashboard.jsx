export default function Dashboard({ totals }) {
  const cards = [
    { label: 'Total Tasks', value: totals.total, tone: 'ink' },
    { label: 'Completed', value: totals.completed, tone: 'teal' },
    { label: 'In Progress', value: totals.inProgress, tone: 'amber' },
    { label: 'Pending', value: totals.pending, tone: 'slate' },
  ]
  const toneStyles = {
    ink: 'bg-ink-900 text-white',
    teal: 'bg-teal-500 text-white',
    amber: 'bg-amber-500 text-white',
    slate: 'bg-slate-200 text-ink-900',
  }
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {cards.map((c) => (
        <div key={c.label} className={`rounded-xl p-4 ${toneStyles[c.tone]}`}>
          <div className="font-display font-semibold text-2xl">{c.value}</div>
          <div className="text-xs opacity-80 mt-1 font-body">{c.label}</div>
        </div>
      ))}
    </div>
  )
}
