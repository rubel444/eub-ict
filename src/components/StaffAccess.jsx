const PERMISSION_LABELS = {
  equipmentLog: 'Equipment Issue/Return Log',
  inventory: 'Inventory (Labs / PC / Projector etc.)',
  reports: 'Reports (view & export)',
}

export default function StaffAccess({ staff, onUpdate }) {
  function togglePermission(staffId, key, current) {
    const s = staff.find((x) => x.staffId === staffId)
    const access = { ...(s.access || {}), [key]: !current }
    onUpdate(staffId, { access })
  }

  function updatePasscode(staffId, value) {
    onUpdate(staffId, { passcode: value })
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
      <h2 className="font-display font-semibold text-ink-900 text-base mb-1">🔑 Staff Access Control</h2>
      <p className="text-sm text-slate-500 mb-4">
        Specific staff-ke specific module-er access dite chailе ekhane personal passcode set kore permission on korun.
        Sheta staff "Staff Login" diye nijer access-er module dhukte parbe — full Admin Panel dekhte parbe na.
      </p>

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 text-xs uppercase tracking-wide border-b border-slate-100">
              <th className="px-3 py-2 font-medium">Name</th>
              <th className="px-3 py-2 font-medium">Personal Passcode</th>
              {Object.entries(PERMISSION_LABELS).map(([key, label]) => (
                <th key={key} className="px-3 py-2 font-medium text-center">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {staff.map((s) => {
              const access = s.access || { equipmentLog: false, inventory: false, reports: false }
              return (
                <tr key={s.staffId} className="border-b border-slate-50">
                  <td className="px-3 py-2 font-medium text-ink-900 whitespace-nowrap">{s.name}</td>
                  <td className="px-3 py-2">
                    <input
                      value={s.passcode || ''}
                      onChange={(e) => updatePasscode(s.staffId, e.target.value)}
                      placeholder="set a code"
                      className="w-32 rounded-md border border-slate-300 px-2 py-1 text-sm font-mono focus:outline-none focus:border-teal-500"
                    />
                  </td>
                  {Object.keys(PERMISSION_LABELS).map((key) => (
                    <td key={key} className="px-3 py-2 text-center">
                      <input
                        type="checkbox"
                        checked={!!access[key]}
                        onChange={() => togglePermission(s.staffId, key, !!access[key])}
                        disabled={!s.passcode}
                        className="w-4 h-4 accent-teal-500 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                      />
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-400 mt-3">Passcode khali rakhle checkbox disable thakbe — permission on korar age personal passcode set korte hobe.</p>
    </div>
  )
}
