import { useState } from 'react'
import { CATEGORIES, DEPARTMENTS, PRIORITIES } from '../data/constants'
import { generateTicketId } from '../utils/calculations'

const empty = {
  date: new Date().toISOString().slice(0, 10),
  memberName: '',
  department: '',
  category: CATEGORIES[0],
  description: '',
  priority: 'Medium',
  startTime: '',
  endTime: '',
}

export default function TicketForm({ staff, tickets, onSubmit }) {
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.memberName || !form.department || !form.description) {
      setError('Name, Department, ar Problem Description fill korte hobe.')
      return
    }
    const id = generateTicketId(form.date, tickets)
    onSubmit({ ...form, id, status: 'Pending' })
    setForm(empty)
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
      <h2 className="font-display font-semibold text-ink-900 text-base mb-1">নতুন টিকেট / New Ticket</h2>
      <p className="text-sm text-slate-500 mb-4 font-body">Date, Name, Department, Problem fill kore submit korun.</p>

      {error && (
        <div className="mb-4 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Date">
          <input
            type="date"
            value={form.date}
            onChange={(e) => update('date', e.target.value)}
            className="input"
          />
        </Field>

        <Field label="Member Name">
          <input
            list="staff-names"
            value={form.memberName}
            onChange={(e) => update('memberName', e.target.value)}
            placeholder="Your name"
            className="input"
          />
          <datalist id="staff-names">
            {staff.map((s) => (
              <option key={s.staffId} value={s.name} />
            ))}
          </datalist>
        </Field>

        <Field label="Department / Location">
          <input
            list="dept-list"
            value={form.department}
            onChange={(e) => update('department', e.target.value)}
            placeholder="e.g. CSE Department"
            className="input"
          />
          <datalist id="dept-list">
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
        </Field>

        <Field label="Problem Category">
          <select value={form.category} onChange={(e) => update('category', e.target.value)} className="input">
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>

        <Field label="Priority">
          <select value={form.priority} onChange={(e) => update('priority', e.target.value)} className="input">
            {PRIORITIES.map((p) => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
        </Field>

        <Field label="Problem Description" full>
          <textarea
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
            placeholder="Describe the issue"
            rows={2}
            className="input resize-none"
          />
        </Field>

        <Field label="Start Time">
          <input type="time" value={form.startTime} onChange={(e) => update('startTime', e.target.value)} className="input" />
        </Field>

        <Field label="End Time">
          <input type="time" value={form.endTime} onChange={(e) => update('endTime', e.target.value)} className="input" />
        </Field>
      </div>

      <button
        type="submit"
        className="mt-5 w-full sm:w-auto px-5 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-lg font-medium text-sm transition-colors"
      >
        Submit Ticket
      </button>
    </form>
  )
}

function Field({ label, children, full }) {
  return (
    <label className={`block ${full ? 'sm:col-span-2' : ''}`}>
      <span className="block text-xs font-medium text-slate-500 mb-1 font-body">{label}</span>
      {children}
    </label>
  )
}
