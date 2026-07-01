export default function NoAccessNotice({ name, moduleLabel }) {
  return (
    <div className="max-w-md mx-auto mt-16 bg-white rounded-xl border border-slate-200 p-6 text-center">
      <p className="text-3xl mb-2">🚫</p>
      <h2 className="font-display font-semibold text-ink-900 text-base mb-1">Access nai</h2>
      <p className="text-sm text-slate-500">
        {name}, apnar account-e <span className="font-medium text-ink-800">{moduleLabel}</span>-er access dewa nai.
        Admin-ke bolun apnar jonno permission on kore dite (Admin Panel → Staff Access).
      </p>
    </div>
  )
}
