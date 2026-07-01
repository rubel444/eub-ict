export const PRIORITIES = [
  { value: 'High', label: '🔴 High', color: 'rose' },
  { value: 'Medium', label: '🟡 Medium', color: 'amber' },
  { value: 'Low', label: '🟢 Low', color: 'teal' },
]

export const STATUSES = ['Pending', 'In Progress', 'Completed']

export const CATEGORIES = [
  'Network/Internet',
  'Hardware',
  'Software',
  'Printer/Scanner',
  'Email/Account',
  'CCTV/Security',
  'Server',
  'Other',
]

export const DEPARTMENTS = [
  'CSE Department',
  'EEE Department',
  'BBA Department',
  'English Department',
  'Admin Office',
  'Accounts Office',
  'Library',
  'Examination Office',
  'Vice Chancellor Office',
]

export function priorityMeta(value) {
  return PRIORITIES.find((p) => p.value === value) || PRIORITIES[1]
}
