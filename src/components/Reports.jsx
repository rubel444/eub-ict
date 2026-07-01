import { exportToCSV } from '../utils/csv'

export default function Reports({ tickets, staffStats, invStats, issues, assets }) {
  const issuedCount = issues.filter((i) => !i.returnDate).length
  const overdueCount = issues.filter((i) => {
    if (i.returnDate) return false
    return i.expectedReturnDate && i.expectedReturnDate < new Date().toISOString().slice(0, 10)
  }).length
  const returnedCount = issues.filter((i) => i.returnDate).length

  const categoryBreakdown = tickets.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + 1
    return acc
  }, {})

  function exportFullReport() {
    const rows = [
      { section: 'Support Tickets', metric: 'Total', value: tickets.length },
      { section: 'Support Tickets', metric: 'Completed', value: tickets.filter((t) => t.status === 'Completed').length },
      { section: 'Support Tickets', metric: 'Pending', value: tickets.filter((t) => t.status === 'Pending').length },
      { section: 'Inventory', metric: 'Total PCs', value: invStats.totalPCs },
      { section: 'Inventory', metric: 'Total Projectors', value: invStats.totalProjectors },
      { section: 'Inventory', metric: 'Classroom Projectors', value: invStats.classroomProjectors },
      { section: 'Inventory', metric: 'Switches', value: invStats.totalSwitches },
      { section: 'Inventory', metric: 'Routers', value: invStats.totalRouters },
      { section: 'Inventory', metric: 'Items needing attention', value: invStats.issuesCount },
      { section: 'Equipment Log', metric: 'Currently issued', value: issuedCount },
      { section: 'Equipment Log', metric: 'Overdue', value: overdueCount },
      { section: 'Equipment Log', metric: 'Returned', value: returnedCount },
    ]
    exportToCSV(rows, [
      { key: 'section', label: 'Section' },
      { key: 'metric', label: 'Metric' },
      { key: 'value', label: 'Value' },
    ], `ict-summary-report-${new Date().toISOString().slice(0, 10)}.csv`)
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
      <div className="flex items-start justify-between mb-1">
        <h2 className="font-display font-semibold text-ink-900 text-base">📊 Overall Reports</h2>
        <button onClick={exportFullReport} className="px-3 py-1.5 text-sm font-medium text-teal-600 border border-teal-200 rounded-lg hover:bg-teal-50 whitespace-nowrap">
          Export Summary CSV
        </button>
      </div>
      <p className="text-sm text-slate-500 mb-5">Shob module-er ekta combined snapshot. Detail data-er jonno respective tab-er CSV export use korun.</p>

      <div className="grid sm:grid-cols-3 gap-5">
        <ReportBlock title="Support Tickets">
          <Row label="Total" value={tickets.length} />
          <Row label="Completed" value={tickets.filter((t) => t.status === 'Completed').length} />
          <Row label="In Progress" value={tickets.filter((t) => t.status === 'In Progress').length} />
          <Row label="Pending" value={tickets.filter((t) => t.status === 'Pending').length} />
          <div className="mt-3 pt-3 border-t border-slate-100">
            <p className="text-xs text-slate-400 mb-1">By category</p>
            {Object.entries(categoryBreakdown).map(([cat, count]) => (
              <Row key={cat} label={cat} value={count} small />
            ))}
          </div>
        </ReportBlock>

        <ReportBlock title="Inventory">
          <Row label="Computer Labs" value={invStats.totalLabs} />
          <Row label="Total PCs" value={invStats.totalPCs} />
          <Row label="Total Projectors" value={invStats.totalProjectors} />
          <Row label="Classroom Projectors" value={invStats.classroomProjectors} />
          <Row label="Switches" value={invStats.totalSwitches} />
          <Row label="Routers" value={invStats.totalRouters} />
          <Row label="Needs Attention" value={invStats.issuesCount} highlight={invStats.issuesCount > 0} />
        </ReportBlock>

        <ReportBlock title="Equipment Issue Log">
          <Row label="Currently Issued" value={issuedCount} />
          <Row label="Overdue" value={overdueCount} highlight={overdueCount > 0} />
          <Row label="Returned" value={returnedCount} />
        </ReportBlock>
      </div>

      <div className="mt-6 pt-5 border-t border-slate-100">
        <p className="text-xs text-slate-400 mb-3">Staff Performance Snapshot</p>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 text-xs uppercase tracking-wide border-b border-slate-100">
                <th className="px-3 py-2 font-medium">Name</th>
                <th className="px-3 py-2 font-medium">Tasks Done</th>
                <th className="px-3 py-2 font-medium">Score</th>
                <th className="px-3 py-2 font-medium">Increment</th>
              </tr>
            </thead>
            <tbody>
              {staffStats.map((s) => (
                <tr key={s.staffId} className="border-b border-slate-50">
                  <td className="px-3 py-2 font-medium text-ink-900">{s.name}</td>
                  <td className="px-3 py-2 text-slate-600">{s.completed}</td>
                  <td className="px-3 py-2 text-slate-600">{s.score}/100</td>
                  <td className="px-3 py-2 text-amber-600 font-medium">{s.increment}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function ReportBlock({ title, children }) {
  return (
    <div className="rounded-lg border border-slate-100 p-4">
      <p className="font-display font-semibold text-sm text-ink-900 mb-3">{title}</p>
      {children}
    </div>
  )
}

function Row({ label, value, small, highlight }) {
  return (
    <div className="flex items-center justify-between py-1">
      <span className={`text-slate-500 ${small ? 'text-xs' : 'text-sm'}`}>{label}</span>
      <span className={`font-medium ${highlight ? 'text-rose-600' : 'text-ink-900'} ${small ? 'text-xs' : 'text-sm'}`}>{value}</span>
    </div>
  )
}
