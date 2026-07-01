import { useState } from 'react'

export default function LabList({ labs, onAdd, onUpdate, onDelete, readOnly }) {
  const [form, setForm] = useState({ name: '', floor: '' })

  function nextLabId() {
    const nums = labs.map((l) => parseInt(l.labId.replace('LAB-', ''), 10)).filter((n) => !isNaN(n))
    const next = nums.length ? Math.max(...nums) + 1 : 1
    return `LAB-${String(next).padStart(2, '0')}`
  }

  function handleAdd(e) {
    e.preventDefault()
    if (!form.name) return
    onAdd({ labId: nextLabId(), ...form })
    setForm({ name: '', floor: '' })
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
      <h2 className="font-display font-semibold text-ink-900 text-base mb-1">🖥️ Computer Labs</h2>
      <p className="text-sm text-slate-500 mb-4">Lab list — eta theke asset add korar somoy location dropdown-e dekha jay.</p>

      <div className="overflow-x-auto scrollbar-thin mb-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 text-xs uppercase tracking-wide border-b border-slate-100">
              <th className="px-3 py-2 font-medium">ID</th>
              <th className="px-3 py-2 font-medium">Lab Name</th>
              <th className="px-3 py-2 font-medium">Floor / Location</th>
              {!readOnly && <th className="px-3 py-2 font-medium"></th>}
            </tr>
          </thead>
          <tbody>
            {labs.map((l) => (
              <tr key={l.labId} className="border-b border-slate-50">
                <td className="px-3 py-2 font-mono text-xs text-slate-500">{l.labId}</td>
                <td className="px-3 py-2 font-medium text-ink-900">
                  {readOnly ? l.name : (
                    <input value={l.name} onChange={(e) => onUpdate(l.labId, { name: e.target.value })} className="w-full rounded-md border border-transparent hover:border-slate-300 focus:border-teal-500 px-2 py-1 text-sm focus:outline-none" />
                  )}
                </td>
                <td className="px-3 py-2 text-slate-600">
                  {readOnly ? l.floor : (
                    <input value={l.floor} onChange={(e) => onUpdate(l.labId, { floor: e.target.value })} className="w-full rounded-md border border-transparent hover:border-slate-300 focus:border-teal-500 px-2 py-1 text-sm focus:outline-none" />
                  )}
                </td>
                {!readOnly && (
                  <td className="px-3 py-2 text-right">
                    <button onClick={() => onDelete(l.labId)} className="text-slate-400 hover:text-rose-600 text-xs font-medium">Remove</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!readOnly && (
        <form onSubmit={handleAdd} className="flex flex-wrap gap-2 items-end border-t border-slate-100 pt-4">
          <div className="flex-1 min-w-[160px]">
            <span className="block text-xs text-slate-500 mb-1">Lab Name</span>
            <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input" placeholder="Computer Lab 3" />
          </div>
          <div className="flex-1 min-w-[140px]">
            <span className="block text-xs text-slate-500 mb-1">Floor / Location</span>
            <input value={form.floor} onChange={(e) => setForm((f) => ({ ...f, floor: e.target.value }))} className="input" placeholder="4th Floor" />
          </div>
          <button type="submit" className="px-4 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-lg font-medium text-sm">Add Lab</button>
        </form>
      )}
    </div>
  )
}
