export default function SetupNotice() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md bg-white rounded-xl border border-slate-200 p-6 text-center">
        <p className="text-3xl mb-2">⚙️</p>
        <h1 className="font-display font-semibold text-ink-900 text-base mb-2">Setup baki ache</h1>
        <p className="text-sm text-slate-500">
          Supabase URL ar Anon Key environment variables hisebe set kora hoyni.
          Vercel Project Settings → Environment Variables-e <code className="bg-slate-100 px-1 rounded">VITE_SUPABASE_URL</code> o{' '}
          <code className="bg-slate-100 px-1 rounded">VITE_SUPABASE_ANON_KEY</code> add kore redeploy korun.
        </p>
      </div>
    </div>
  )
}
