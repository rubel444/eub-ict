export default function Header({ tab, setTab, sessionLabel, onLogout }) {
  return (
    <header className="bg-ink-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-display font-semibold text-lg sm:text-xl tracking-tight">
            ICT DEPARTMENT
          </h1>
          <p className="text-ink-700 text-[13px] text-slate-400 font-body">
            Task & Support Management Console
          </p>
        </div>
        {sessionLabel && (
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-300">
            <span>{sessionLabel}</span>
            <button onClick={onLogout} className="text-rose-300 hover:text-rose-200 font-medium">Logout</button>
          </div>
        )}
        <nav className="flex gap-1 bg-ink-800 rounded-lg p-1 self-start sm:self-auto overflow-x-auto scrollbar-thin">
          <button
            onClick={() => setTab('log')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors font-body whitespace-nowrap ${
              tab === 'log' ? 'bg-teal-500 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            Support Log
          </button>
          <button
            onClick={() => setTab('equipment')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors font-body whitespace-nowrap ${
              tab === 'equipment' ? 'bg-teal-500 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            Equipment Log
          </button>
          <button
            onClick={() => setTab('inventory')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors font-body whitespace-nowrap ${
              tab === 'inventory' ? 'bg-teal-500 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            Inventory
          </button>
          <button
            onClick={() => setTab('reports')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors font-body whitespace-nowrap ${
              tab === 'reports' ? 'bg-teal-500 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            Reports
          </button>
          <button
            onClick={() => setTab('admin')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors font-body whitespace-nowrap ${
              tab === 'admin' ? 'bg-teal-500 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            Admin Panel
          </button>
        </nav>
      </div>
    </header>
  )
}
