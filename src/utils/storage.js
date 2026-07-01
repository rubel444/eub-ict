const KEYS = {
  adminAuthed: 'ict_tasks_admin_authed_v1',
  staffSession: 'ict_tasks_staff_session_v1',
}

export function getAdminAuthed() {
  return sessionStorage.getItem(KEYS.adminAuthed) === 'true'
}

export function setAdminAuthed(val) {
  if (val) sessionStorage.setItem(KEYS.adminAuthed, 'true')
  else sessionStorage.removeItem(KEYS.adminAuthed)
}

export function getStaffSession() {
  try {
    const raw = sessionStorage.getItem(KEYS.staffSession)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setStaffSession(session) {
  if (session) sessionStorage.setItem(KEYS.staffSession, JSON.stringify(session))
  else sessionStorage.removeItem(KEYS.staffSession)
}
