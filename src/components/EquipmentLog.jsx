import { useMemo, useState } from 'react'
import { PURPOSE_SUGGESTIONS } from '../data/inventoryConstants'
import { issueStatus, generateIssueId } from '../utils/issueHelpers'
import { exportToCSV } from '../utils/csv'

const emptyForm = {
  itemName: '',
  takenBy: '',
  department: '',
  purpose: '',
  issueDate: new Date().toISOString().slice(0, 10),
  expectedReturnDate: '',
}

export default function EquipmentLog({ issues, assets, staffName, onAdd, onMarkReturned, onDelete, readOnly }) {
  const [form, setForm] = useState(emptyForm)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.itemName || !form.takenBy) return
    const id = generateIssueId(issues)
    onAdd({ ...form, id, handledBy: staffName || 'Admin', returnDate: '' })
    setForm(emptyForm)
  }

  const withStatus = useMemo(() => issues.map((i) => ({ ...i, status: issueStatus(i) })), [issues])

  const filtered = useMemo(() => {
    return withStatus
      .filter((i) => (statusFilter === 'All' ? true : i.status === statusFilter))
      .filter((i) => {
        if (!search) return true
        const q = search.toLowerCase()
        return i.itemName.toLowerCase().includes(q) || i.takenBy.toLowerCase().includes(q) || (i.department || '').toLowerCase().includes(q)
      })
      .sort((a, b) => (a.issueDate < b.issueDate ? 1 : -1))
  }, [withStatus, search, statusFilter])

  function handleExport() {
    exportToCSV(
      filtered,
      [
        { key: 'id', label: 'Log ID' },
        { key: 'itemName', label: 'Item' },
        { key: 'takenBy', label: 'Taken By' },
        { key: 'department', label: 'Department' },
        { key: 'purpose', label: 'Purpose' },
        { key: 'handledBy', label: 'Issued By (ICT)' },
        { key: 'issueDate', label: 'Issue Date' },
        { key: 'expectedReturnDate', label: 'Expected Return' },
        { key: 'returnDate', label: 'Returned On' },
        { key: 'status', label: 'Status' },
      ],
      `equipment-log-${new Date().toISOString().slice(0, 10)}.csv`
    )
  }

  return (
    <div className="space-y-6">
      {!readOnly && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
          <h2 className="font-display font-semibold text-ink-900 text-base mb-1">🧰 Equipment Issue Entry</h2>
          <p className="text-sm text-slate-500 mb-4">Ke kon item kon kajer jonno nilo, eta entry din.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Item Name">
              <input
                list="asset-names"
                value={form.itemName}
                onChange={(e) => update('itemName', e.target.value)}
                placeholder="e.g. HDMI Cable, Projector, Mouse"
                className="input"
              />
              <datalist id="asset-names">
                {assets.map((a) => (
                  <option key={a.assetId} value={a.name} />
                ))}
              </datalist>
            </Field>
            <Field label="Taken By (Name)">
              <input value={form.takenBy} onChange={(e) => update('takenBy', e.target.value)} placeholder="Who is taking it" className="input" />
            </Field>
            <Field label="Department / Room">
              <input value={form.department} onChange={(e) => update('department', e.target.value)} placeholder="e.g. CSE Department" className="input" />
            </Field>
            <Field label="Purpose">
              <input
                list="purpose-list"
                value={form.purpose}
                onChange={(e) => update('purpose', e.target.value)}
                placeholder="e.g. Class presentation"
                className="input"
              />
              <datalist id="purpose-list">
                {PURPOSE_SUGGESTIONS.map((p) => (
                  <option key={p} value={p} />
                ))}
              </datalist>
            </Field>
            <Field label="Issue Date">
              <input type="date" value={form.issueDate} onChange={(e) => update('issueDate', e.target.value)} className="input" />
            </Field>
            <Field label="Expected Return Date">
              <input type="date" value={form.expectedReturnDate} onChange={(e) => update('expectedReturnDate', e.target.value)} className="input" />
            </Field>
          </div>
          <button type="submit" className="mt-5 px-5 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-lg font-medium text-sm">
            Add Entry
          </button>
        </form>
      )}

      <div className="bg-white rounded-xl border border-slate-200">
        <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 border-b border-slate-100">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search item, name, department..." className="input sm:max-w-xs" />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input sm:max-w-[160px]">
            <option value="All">All Status</option>
            <option value="Issued">Issued</option>
            <option value="Overdue">Overdue</option>
            <option value="Returned">Returned</option>
          </select>
          <button onClick={handleExport} className="ml-auto px-3 py-2 text-sm font-medium text-teal-600 border border-teal-200 rounded-lg hover:bg-teal-50 whitespace-nowrap">
            Export CSV
          </button>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 text-xs uppercase tracking-wide border-b border-slate-100">
                <th className="px-4 py-3 font-medium">Item</th>
                <th className="px-4 py-3 font-medium">Taken By</th>
                <th className="px-4 py-3 font-medium">Purpose</th>
                <th className="px-4 py-3 font-medium">Issue Date</th>
                <th className="px-4 py-3 font-medium">Expected Return</th>
                <th className="px-4 py-3 font-medium">Status</th>
                {!readOnly && <th className="px-4 py-3 font-medium"></th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((i) => (
                <tr key={i.id} className="border-b border-slate-50">
                  <td className="px-4 py-3 font-medium text-ink-900">{i.itemName}</td>
                  <td className="px-4 py-3 text-slate-600">
                    <div>{i.takenBy}</div>
                    <div className="text-xs text-slate-400">{i.department}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{i.purpose || '—'}</td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{i.issueDate}</td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{i.expectedReturnDate || '—'}</td>
                  <td className="px-4 py-3"><IssueBadge status={i.status} /></td>
                  {!readOnly && (
                    <td className="px-4 py-3 flex gap-2">
                      {i.status !== 'Returned' && (
                        <button onClick={() => onMarkReturned(i.id)} className="text-teal-600 hover:text-teal-700 text-xs font-medium whitespace-nowrap">
                          Mark Returned
                        </button>
                      )}
                      <button onClick={() => onDelete(i.id)} className="text-slate-400 hover:text-rose-600 text-xs font-medium">
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-400 text-sm">Kono entry pawa jay nai.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-slate-500 mb-1">{label}</span>
      {children}
    </label>
  )
}

function IssueBadge({ status }) {
  const styles = {
    Issued: 'bg-amber-50 text-amber-700',
    Overdue: 'bg-rose-50 text-rose-700',
    Returned: 'bg-teal-50 text-teal-700',
  }
  return <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${styles[status]}`}>{status}</span>
}
