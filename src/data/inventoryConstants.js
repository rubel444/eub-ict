export const ASSET_TYPES = ['PC', 'Projector', 'Switch', 'Router', 'Printer', 'UPS', 'Scanner', 'CCTV Camera', 'Other']

export const LOCATION_TYPES = ['Lab', 'Classroom', 'Office', 'Other']

export const ASSET_STATUS = ['Working', 'Under Repair', 'Damaged', 'Retired']

export const PURPOSE_SUGGESTIONS = [
  'Class presentation',
  'Exam invigilation',
  'Meeting/Seminar',
  'Office work',
  'Event/Program',
  'Repair/Maintenance',
]

export function statusTone(status) {
  if (status === 'Working') return 'teal'
  if (status === 'Under Repair') return 'amber'
  if (status === 'Damaged') return 'rose'
  return 'slate'
}
