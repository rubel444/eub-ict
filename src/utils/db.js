import { supabase } from './supabaseClient'

// ---------- mappers: db (snake_case) <-> app (camelCase) ----------

const ticketFromDb = (r) => ({
  id: r.id, date: r.date, memberName: r.member_name, department: r.department,
  category: r.category, description: r.description, priority: r.priority,
  startTime: r.start_time, endTime: r.end_time, status: r.status,
})
const ticketToDb = (t) => ({
  id: t.id, date: t.date, member_name: t.memberName, department: t.department,
  category: t.category, description: t.description, priority: t.priority,
  start_time: t.startTime, end_time: t.endTime, status: t.status,
})

const staffFromDb = (r) => ({
  staffId: r.staff_id, name: r.name, designation: r.designation, joinYear: r.join_year,
  passcode: r.passcode || '', access: r.access || { equipmentLog: false, inventory: false, reports: false },
})
const staffToDb = (s) => ({
  staff_id: s.staffId, name: s.name, designation: s.designation, join_year: s.joinYear,
  passcode: s.passcode || '', access: s.access || { equipmentLog: false, inventory: false, reports: false },
})

const labFromDb = (r) => ({ labId: r.lab_id, name: r.name, floor: r.floor })
const labToDb = (l) => ({ lab_id: l.labId, name: l.name, floor: l.floor })

const assetFromDb = (r) => ({
  assetId: r.asset_id, type: r.type, name: r.name, locationType: r.location_type,
  locationName: r.location_name, status: r.status, cpu: r.cpu, ram: r.ram,
  storage: r.storage, os: r.os, notes: r.notes,
})
const assetToDb = (a) => ({
  asset_id: a.assetId, type: a.type, name: a.name, location_type: a.locationType,
  location_name: a.locationName, status: a.status, cpu: a.cpu, ram: a.ram,
  storage: a.storage, os: a.os, notes: a.notes,
})

const issueFromDb = (r) => ({
  id: r.id, itemName: r.item_name, takenBy: r.taken_by, department: r.department,
  purpose: r.purpose, handledBy: r.handled_by, issueDate: r.issue_date,
  expectedReturnDate: r.expected_return_date, returnDate: r.return_date,
})
const issueToDb = (i) => ({
  id: i.id, item_name: i.itemName, taken_by: i.takenBy, department: i.department,
  purpose: i.purpose, handled_by: i.handledBy, issue_date: i.issueDate,
  expected_return_date: i.expectedReturnDate || null, return_date: i.returnDate || null,
})

// ---------- generic CRUD factory ----------

function makeTable(table, idCol, appIdKey, fromDb, toDb) {
  return {
    async list() {
      const { data, error } = await supabase.from(table).select('*').order('created_at', { ascending: true })
      if (error) throw error
      return data.map(fromDb)
    },
    async insert(item) {
      const { data, error } = await supabase.from(table).insert(toDb(item)).select()
      if (error) throw error
      return fromDb(data[0])
    },
    async update(id, patch) {
      const dbPatch = toDb({ [appIdKey]: id, ...patch })
      delete dbPatch[idCol]
      const { data, error } = await supabase.from(table).update(dbPatch).eq(idCol, id).select()
      if (error) throw error
      return fromDb(data[0])
    },
    async remove(id) {
      const { error } = await supabase.from(table).delete().eq(idCol, id)
      if (error) throw error
    },
  }
}

export const ticketsApi = makeTable('tickets', 'id', 'id', ticketFromDb, ticketToDb)
export const staffApi = makeTable('staff', 'staff_id', 'staffId', staffFromDb, staffToDb)
export const labsApi = makeTable('labs', 'lab_id', 'labId', labFromDb, labToDb)
export const assetsApi = makeTable('assets', 'asset_id', 'assetId', assetFromDb, assetToDb)
export const issuesApi = makeTable('issues', 'id', 'id', issueFromDb, issueToDb)

// ---------- realtime subscriptions: auto-refresh when any user changes data ----------

export function subscribeTable(table, onChange) {
  const channel = supabase
    .channel(`public:${table}`)
    .on('postgres_changes', { event: '*', schema: 'public', table }, onChange)
    .subscribe()
  return () => supabase.removeChannel(channel)
}
