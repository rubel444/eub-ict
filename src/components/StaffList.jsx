import { useState } from 'react'

export default function StaffList({ staff, onAdd, onUpdate, onDelete }) {
  const [form, setForm] = useState({ name: '', designation: '', joinYear: new Date().getFullYear() })

  function nextStaffId() {
    const nums = staff.map((s) => parseInt(s.staffId.replace('ICT-', ''), 10)).filter((n) => !isNaN(n))
    const next = nums.length ? Math.max(...nums) + 1 : 1
    return `ICT-${String(next).padStart(2, '0')}`
  }

  function handleAdd(e) {
    e.preventDefault()
    if (!form.name || !form.designation) return
    onAdd({ staffId: nextStaffId(), ...form, joinYear: Number(form.joinYear), passcode: '', access: { equipmentLog: false, inventory: false, reports: false } })
    setForm({ name: '', designation: '', joinYear: new Date().getFullYear() })
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
      <h2 className="font-display font-semibold text-ink-900 text-base mb-1">👥 ICT Staff List</h2>
      <p className="text-sm text-slate-500 mb-4">Staff roster manage korun — join year update korle performance score auto recalculate hobe.</p>

      <div className="overflow-x-auto scrollbar-thin mb-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 text-xs uppercase tracking-wide border-b border-slate-100">
              <th className="px-3 py-2 font-medium">ID</th>
              <th className="px-3 py-2 font-medium">Name</th>
              <th className="px-3 py-2 font-medium">Designation</th>
              <th className="px-3 py-2 font-medium">Join Year</th>
              <th className="px-3 py-2 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {staff.map((s) => (
              <tr key={s.staffId} className="border-b border-slate-50">
                <td className="px-3 py-2 font-mono text-xs text-slate-500">{s.staffId}</td>
                <td className="px-3 py-2 font-medium text-ink-900">{s.name}</td>
                <td className="px-3 py-2">
                  <input
                    value={s.designation}
                    onChange={(e) => onUpdate(s.staffId, { designation: e.target.value })}
                    className="w-full rounded-md border border-transparent hover:border-slate-300 focus:border-teal-500 px-2 py-1 text-sm focus:outline-none"
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    type="number"
                    value={s.joinYear}
                    onChange={(e) => onUpdate(s.staffId, { joinYear: Number(e.target.value) })}
                    className="w-20 rounded-md border border-transparent hover:border-slate-300 focus:border-teal-500 px-2 py-1 text-sm focus:outline-none"
                  />
                </td>
                <td className="px-3 py-2 text-right">
                  <button onClick={() => onDelete(s.staffId)} className="text-slate-400 hover:text-rose-600 text-xs font-medium">
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form onSubmit={handleAdd} className="flex flex-wrap gap-2 items-end border-t border-slate-100 pt-4">
        <div className="flex-1 min-w-[140px]">
          <span className="block text-xs text-slate-500 mb-1">Name</span>
          <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input" placeholder="New staff name" />
        </div>
        <div className="flex-1 min-w-[140px]">
          <span className="block text-xs text-slate-500 mb-1">Designation</span>
          <input value={form.designation} onChange={(e) => setForm((f) => ({ ...f, designation: e.target.value }))} className="input" placeholder="ICT Officer" />
        </div>
        <div className="w-28">
          <span className="block text-xs text-slate-500 mb-1">Join Year</span>
          <input type="number" value={form.joinYear} onChange={(e) => setForm((f) => ({ ...f, joinYear: e.target.value }))} className="input" />
        </div>
        <button type="submit" className="px-4 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-lg font-medium text-sm">
          Add Staff
        </button>
      </form>
    </div>
  )
}
