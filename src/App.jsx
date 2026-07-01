import { useEffect, useState, useCallback } from 'react'
import Header from './components/Header'
import TicketForm from './components/TicketForm'
import TicketTable from './components/TicketTable'
import Dashboard from './components/Dashboard'
import StaffList from './components/StaffList'
import IncrementReport from './components/IncrementReport'
import AdminGate from './components/AdminGate'
import StaffLoginGate from './components/StaffLoginGate'
import NoAccessNotice from './components/NoAccessNotice'
import StaffAccess from './components/StaffAccess'
import EquipmentLog from './components/EquipmentLog'
import Reports from './components/Reports'
import InventoryPanel from './components/inventory/InventoryPanel'
import SetupNotice from './components/SetupNotice'
import { supabaseReady } from './utils/supabaseClient'
import { ticketsApi, staffApi, labsApi, assetsApi, issuesApi, subscribeTable } from './utils/db'
import { getAdminAuthed, setAdminAuthed, getStaffSession, setStaffSession } from './utils/storage'
import { buildStaffStats, dashboardTotals } from './utils/calculations'
import { inventoryStats } from './utils/inventoryStats'

const MODULE_LABELS = {
  equipmentLog: 'Equipment Issue/Return Log',
  inventory: 'Inventory',
  reports: 'Reports',
}

export default function App() {
  if (!supabaseReady) return <SetupNotice />

  const [tab, setTab] = useState('log')
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  const [tickets, setTickets] = useState([])
  const [staff, setStaff] = useState([])
  const [labs, setLabs] = useState([])
  const [assets, setAssets] = useState([])
  const [issues, setIssues] = useState([])

  const [adminUnlocked, setAdminUnlocked] = useState(getAdminAuthed())
  const [staffSession, setStaffSessionState] = useState(getStaffSession())

  const loadAll = useCallback(async () => {
    try {
      const [t, s, l, a, i] = await Promise.all([
        ticketsApi.list(), staffApi.list(), labsApi.list(), assetsApi.list(), issuesApi.list(),
      ])
      setTickets(t); setStaff(s); setLabs(l); setAssets(a); setIssues(i)
      setErrorMsg('')
    } catch (err) {
      setErrorMsg(err.message || 'Data load korte somossa hoyese.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadAll() }, [loadAll])

  // Live sync: if any other user/device changes data, refetch automatically
  useEffect(() => {
    const unsubs = [
      subscribeTable('tickets', loadAll),
      subscribeTable('staff', loadAll),
      subscribeTable('labs', loadAll),
      subscribeTable('assets', loadAll),
      subscribeTable('issues', loadAll),
    ]
    return () => unsubs.forEach((u) => u())
  }, [loadAll])

  // keep staff session in sync with latest permissions
  useEffect(() => {
    if (staffSession && staff.length) {
      const fresh = staff.find((s) => s.staffId === staffSession.staffId)
      if (fresh && JSON.stringify(fresh) !== JSON.stringify(staffSession)) {
        setStaffSessionState(fresh)
        setStaffSession(fresh)
      }
      if (!fresh) {
        setStaffSessionState(null)
        setStaffSession(null)
      }
    }
  }, [staff]) // eslint-disable-line react-hooks/exhaustive-deps

  function withErr(fn) {
    return async (...args) => {
      try {
        await fn(...args)
      } catch (err) {
        setErrorMsg(err.message || 'Kichu vul hoyese, abar try korun.')
      }
    }
  }

  // ---- ticket actions ----
  const addTicket = withErr(async (t) => { await ticketsApi.insert(t); await loadAll() })
  const updateTicketStatus = withErr(async (id, status) => { await ticketsApi.update(id, { status }); await loadAll() })
  const deleteTicket = withErr(async (id) => { await ticketsApi.remove(id); await loadAll() })

  // ---- staff actions ----
  const addStaffMember = withErr(async (s) => { await staffApi.insert(s); await loadAll() })
  const updateStaffMember = withErr(async (staffId, patch) => { await staffApi.update(staffId, patch); await loadAll() })
  const deleteStaffMember = withErr(async (staffId) => { await staffApi.remove(staffId); await loadAll() })

  // ---- lab actions ----
  const addLab = withErr(async (l) => { await labsApi.insert(l); await loadAll() })
  const updateLab = withErr(async (labId, patch) => { await labsApi.update(labId, patch); await loadAll() })
  const deleteLab = withErr(async (labId) => { await labsApi.remove(labId); await loadAll() })

  // ---- asset actions ----
  const addAsset = withErr(async (a) => { await assetsApi.insert(a); await loadAll() })
  const updateAsset = withErr(async (assetId, patch) => { await assetsApi.update(assetId, patch); await loadAll() })
  const deleteAsset = withErr(async (assetId) => { await assetsApi.remove(assetId); await loadAll() })

  // ---- equipment issue log actions ----
  const addIssue = withErr(async (i) => { await issuesApi.insert(i); await loadAll() })
  const markReturned = withErr(async (id) => { await issuesApi.update(id, { returnDate: new Date().toISOString().slice(0, 10) }); await loadAll() })
  const deleteIssue = withErr(async (id) => { await issuesApi.remove(id); await loadAll() })

  // ---- auth ----
  function unlockAdmin() { setAdminAuthed(true); setAdminUnlocked(true) }
  function loginStaff(s) { setStaffSession(s); setStaffSessionState(s) }
  function logout() {
    setAdminAuthed(false); setAdminUnlocked(false)
    setStaffSession(null); setStaffSessionState(null)
    setTab('log')
  }

  const isFullAdmin = adminUnlocked
  const hasPermission = (key) => isFullAdmin || (staffSession && staffSession.access && staffSession.access[key])

  const staffStats = buildStaffStats(staff, tickets)
  const totals = dashboardTotals(tickets)
  const invStats = inventoryStats(assets, labs)
  const sessionLabel = isFullAdmin ? 'Logged in as Admin' : staffSession ? `Logged in as ${staffSession.name}` : null

  function renderGated(moduleKey, content) {
    if (hasPermission(moduleKey)) return content
    if (staffSession) return <NoAccessNotice name={staffSession.name} moduleLabel={MODULE_LABELS[moduleKey]} />
    return <StaffLoginGate staff={staff} moduleLabel={MODULE_LABELS[moduleKey]} onLogin={loginStaff} />
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-400 text-sm">
        Loading...
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header tab={tab} setTab={setTab} sessionLabel={sessionLabel} onLogout={logout} />

      {errorMsg && (
        <div className="bg-rose-50 border-b border-rose-200 text-rose-700 text-sm text-center py-2 px-4">
          {errorMsg}
        </div>
      )}

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {tab === 'log' && (
          <>
            <TicketForm staff={staff} tickets={tickets} onSubmit={addTicket} />
            <TicketTable tickets={tickets} isAdmin={false} />
          </>
        )}

        {tab === 'equipment' && renderGated('equipmentLog', (
          <EquipmentLog
            issues={issues}
            assets={assets}
            staffName={isFullAdmin ? 'Admin' : staffSession?.name}
            onAdd={addIssue}
            onMarkReturned={markReturned}
            onDelete={deleteIssue}
            readOnly={false}
          />
        ))}

        {tab === 'inventory' && renderGated('inventory', (
          <InventoryPanel
            labs={labs}
            assets={assets}
            invStats={invStats}
            onAddLab={addLab}
            onUpdateLab={updateLab}
            onDeleteLab={deleteLab}
            onAddAsset={addAsset}
            onUpdateAsset={updateAsset}
            onDeleteAsset={deleteAsset}
            readOnly={false}
          />
        ))}

        {tab === 'reports' && renderGated('reports', (
          <Reports tickets={tickets} staffStats={staffStats} invStats={invStats} issues={issues} assets={assets} />
        ))}

        {tab === 'admin' && (
          isFullAdmin ? (
            <>
              <Dashboard totals={totals} />
              <TicketTable tickets={tickets} isAdmin={true} onUpdateStatus={updateTicketStatus} onDelete={deleteTicket} />
              <StaffList staff={staff} onAdd={addStaffMember} onUpdate={updateStaffMember} onDelete={deleteStaffMember} />
              <StaffAccess staff={staff} onUpdate={updateStaffMember} />
              <IncrementReport staffStats={staffStats} />
            </>
          ) : (
            <AdminGate onUnlock={unlockAdmin} />
          )
        )}
      </main>

      <footer className="text-center text-xs text-slate-400 py-6">
        ICT Department Task Manager · Data synced live across all devices
      </footer>
    </div>
  )
}
