import { useMemo, useState } from 'react'
import { STATUSES, priorityMeta } from '../data/constants'
import { exportToCSV } from '../utils/csv'

export default function TicketTable({ tickets, onUpdateStatus, onDelete, isAdmin }) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered = useMemo(() => {
    return tickets
      .filter((t) => (statusFilter === 'All' ? true : t.status === statusFilter))
      .filter((t) => {
        if (!search) return true
        const q = search.toLowerCase()
        return (
          t.id.toLowerCase().includes(q) ||
          t.memberName.toLowerCase().includes(q) ||
          t.department.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
        )
      })
      .sort((a, b) => (a.date < b.date ? 1 : -1))
  }, [tickets, search, statusFilter])

  function handleExport() {
    exportToCSV(
      filtered,
      [
        { key: 'id', label: 'Ticket ID' },
        { key: 'date', label: 'Date' },
        { key: 'memberName', label: 'Member Name' },
        { key: 'department', label: 'Department' },
        { key: 'category', label: 'Category' },
        { key: 'description', label: 'Problem Description' },
        { key: 'priority', label: 'Priority' },
        { key: 'startTime', label: 'Start Time' },
        { key: 'endTime', label: 'End Time' },
        { key: 'status', label: 'Status' },
      ],
      `ict-support-log-${new Date().toISOString().slice(0, 10)}.csv`
    )
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200">
      <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 border-b border-slate-100">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search ticket, name, department..."
          className="input sm:max-w-xs"
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input sm:max-w-[160px]">
          <option value="All">All Status</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button
          onClick={handleExport}
          className="ml-auto px-3 py-2 text-sm font-medium text-teal-600 border border-teal-200 rounded-lg hover:bg-teal-50 transition-colors whitespace-nowrap"
        >
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 text-xs uppercase tracking-wide font-body border-b border-slate-100">
              <th className="px-4 py-3 font-medium">Ticket</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Member</th>
              <th className="px-4 py-3 font-medium">Department</th>
              <th className="px-4 py-3 font-medium">Problem</th>
              <th className="px-4 py-3 font-medium">Time</th>
              <th className="px-4 py-3 font-medium">Status</th>
              {isAdmin && <th className="px-4 py-3 font-medium"></th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => {
              const pm = priorityMeta(t.priority)
              return (
                <tr key={t.id} className="border-b border-slate-50 hover:bg-slate-50/60 align-top">
                  <td className="px-4 py-3">
                    <span className={`asset-tag priority-${pm.value.toLowerCase()} inline-block bg-slate-100 text-ink-800 text-xs font-semibold px-3 py-1`}>
                      {t.id}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{t.date}</td>
                  <td className="px-4 py-3 font-medium text-ink-900">{t.memberName}</td>
                  <td className="px-4 py-3 text-slate-600">{t.department}</td>
                  <td className="px-4 py-3 text-slate-600 max-w-xs">
                    <div className="font-medium text-ink-800">{t.category}</div>
                    <div className="text-slate-500 text-[13px]">{t.description}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap font-mono text-[13px]">
                    {t.startTime || '—'}–{t.endTime || '—'}
                  </td>
                  <td className="px-4 py-3">
                    {isAdmin ? (
                      <select
                        value={t.status}
                        onChange={(e) => onUpdateStatus(t.id, e.target.value)}
                        className="text-xs rounded-md border border-slate-300 px-2 py-1"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    ) : (
                      <StatusBadge status={t.status} />
                    )}
                  </td>
                  {isAdmin && (
                    <td className="px-4 py-3">
                      <button
                        onClick={() => onDelete(t.id)}
                        className="text-slate-400 hover:text-rose-600 text-xs font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              )
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={isAdmin ? 8 : 7} className="px-4 py-10 text-center text-slate-400 text-sm">
                  Kono ticket pawa jay nai.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function StatusBadge({ status }) {
  const styles = {
    Completed: 'bg-teal-50 text-teal-700',
    'In Progress': 'bg-amber-50 text-amber-700',
    Pending: 'bg-slate-100 text-slate-600',
  }
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${styles[status] || styles.Pending}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === 'Pending' ? 'pulse-dot' : ''} ${
        status === 'Completed' ? 'bg-teal-500' : status === 'In Progress' ? 'bg-amber-500' : 'bg-slate-400'
      }`} />
      {status}
    </span>
  )
}
