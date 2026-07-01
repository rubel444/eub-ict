import { exportToCSV } from '../utils/csv'

export default function IncrementReport({ staffStats }) {
  function handleExport() {
    exportToCSV(
      staffStats.map((s) => ({
        ...s,
        promotionLabel: s.promotion.label,
        incrementLabel: `${s.increment}%`,
      })),
      [
        { key: 'staffId', label: 'Staff ID' },
        { key: 'name', label: 'Name' },
        { key: 'designation', label: 'Designation' },
        { key: 'joinYear', label: 'Join Year' },
        { key: 'yearsOfService', label: 'Years of Service' },
        { key: 'completed', label: 'Tasks Completed' },
        { key: 'score', label: 'Performance Score' },
        { key: 'incrementLabel', label: 'Increment %' },
        { key: 'promotionLabel', label: 'Promotion Status' },
      ],
      `ict-increment-report-${new Date().getFullYear()}.csv`
    )
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
      <div className="flex items-start justify-between mb-1">
        <h2 className="font-display font-semibold text-ink-900 text-base">📈 Increment & Promotion Report ({new Date().getFullYear()})</h2>
        <button onClick={handleExport} className="px-3 py-1.5 text-sm font-medium text-teal-600 border border-teal-200 rounded-lg hover:bg-teal-50 whitespace-nowrap">
          Export CSV
        </button>
      </div>
      <p className="text-sm text-slate-500 mb-4">Score = (Tasks Completed × 2) + (Years of Service × 5), max 100 · ≥90→15% · ≥75→10% · ≥60→7% · &lt;60→5% · Promotion: 5+ yrs &amp; score ≥80</p>

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 text-xs uppercase tracking-wide border-b border-slate-100">
              <th className="px-3 py-2 font-medium">Name</th>
              <th className="px-3 py-2 font-medium">Designation</th>
              <th className="px-3 py-2 font-medium">Yrs</th>
              <th className="px-3 py-2 font-medium">Tasks Done</th>
              <th className="px-3 py-2 font-medium">Score</th>
              <th className="px-3 py-2 font-medium">Increment</th>
              <th className="px-3 py-2 font-medium">Promotion</th>
            </tr>
          </thead>
          <tbody>
            {staffStats.map((s) => (
              <tr key={s.staffId} className="border-b border-slate-50">
                <td className="px-3 py-2 font-medium text-ink-900">{s.name}</td>
                <td className="px-3 py-2 text-slate-600">{s.designation}</td>
                <td className="px-3 py-2 text-slate-600">{s.yearsOfService}</td>
                <td className="px-3 py-2 text-slate-600">{s.completed}</td>
                <td className="px-3 py-2">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-teal-500" style={{ width: `${s.score}%` }} />
                    </div>
                    <span className="text-xs font-mono text-slate-500">{s.score}/100</span>
                  </div>
                </td>
                <td className="px-3 py-2 font-medium text-amber-600">{s.increment}%</td>
                <td className="px-3 py-2 text-xs">{s.promotion.label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
