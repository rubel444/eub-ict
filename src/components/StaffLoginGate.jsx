import { useState } from 'react'

export default function StaffLoginGate({ staff, moduleLabel, onLogin }) {
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const s = staff.find((x) => x.name === name)
    if (!s || !s.passcode || s.passcode !== code) {
      setError('Name ba passcode mile nai.')
      return
    }
    onLogin(s)
  }

  return (
    <div className="max-w-sm mx-auto mt-16 bg-white rounded-xl border border-slate-200 p-6">
      <h2 className="font-display font-semibold text-ink-900 text-base mb-1">🔒 Staff Login</h2>
      <p className="text-sm text-slate-500 mb-4">{moduleLabel} access korte apnar name o personal passcode din.</p>
      <form onSubmit={handleSubmit}>
        <select value={name} onChange={(e) => setName(e.target.value)} className="input mb-3">
          <option value="">Select your name</option>
          {staff.map((s) => (
            <option key={s.staffId} value={s.name}>{s.name}</option>
          ))}
        </select>
        <input
          type="password"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Personal passcode"
          className="input mb-3"
        />
        {error && <p className="text-rose-600 text-sm mb-3">{error}</p>}
        <button type="submit" className="w-full px-4 py-2.5 bg-ink-900 hover:bg-ink-800 text-white rounded-lg font-medium text-sm">
          Login
        </button>
      </form>
      <p className="text-xs text-slate-400 mt-3">Passcode na thakle Admin-ke bolun apnar jonno access set kore dite.</p>
    </div>
  )
}
