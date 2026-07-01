import { useState } from 'react'

const ADMIN_PASSCODE = 'ict2026'

export default function AdminGate({ onUnlock }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (code === ADMIN_PASSCODE) {
      onUnlock()
    } else {
      setError('Passcode mile nai.')
    }
  }

  return (
    <div className="max-w-sm mx-auto mt-16 bg-white rounded-xl border border-slate-200 p-6">
      <h2 className="font-display font-semibold text-ink-900 text-base mb-1">🔒 Admin Access</h2>
      <p className="text-sm text-slate-500 mb-4">Dashboard, Staff List & Increment Report admin-only.</p>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Passcode"
          className="input mb-3"
          autoFocus
        />
        {error && <p className="text-rose-600 text-sm mb-3">{error}</p>}
        <button type="submit" className="w-full px-4 py-2.5 bg-ink-900 hover:bg-ink-800 text-white rounded-lg font-medium text-sm">
          Unlock
        </button>
      </form>
    </div>
  )
}
