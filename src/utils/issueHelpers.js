export function issueStatus(issue) {
  if (issue.returnDate) return 'Returned'
  if (issue.expectedReturnDate && issue.expectedReturnDate < new Date().toISOString().slice(0, 10)) return 'Overdue'
  return 'Issued'
}

export function generateIssueId(existing) {
  const nums = existing.map((i) => parseInt(i.id.replace('EQ-', ''), 10)).filter((n) => !isNaN(n))
  const next = nums.length ? Math.max(...nums) + 1 : 1
  return `EQ-${String(next).padStart(4, '0')}`
}
