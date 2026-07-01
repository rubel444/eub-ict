export function yearsOfService(joinYear) {
  const currentYear = new Date().getFullYear()
  return Math.max(0, currentYear - Number(joinYear))
}

export function tasksCompletedFor(name, tickets) {
  return tickets.filter((t) => t.memberName === name && t.status === 'Completed').length
}

export function performanceScore(tasksCompleted, yos) {
  return Math.min(100, tasksCompleted * 2 + yos * 5)
}

export function incrementPercent(score) {
  if (score >= 90) return 15
  if (score >= 75) return 10
  if (score >= 60) return 7
  return 5
}

export function promotionStatus(yos, score) {
  if (yos >= 5 && score >= 80) return { label: '✅ Eligible', tone: 'teal' }
  if (yos >= 3 && score >= 70) return { label: '🔍 In Review', tone: 'amber' }
  return { label: '❌ Not Yet', tone: 'slate' }
}

export function buildStaffStats(staff, tickets) {
  return staff.map((s) => {
    const yos = yearsOfService(s.joinYear)
    const totalTasks = tickets.filter((t) => t.memberName === s.name).length
    const completed = tasksCompletedFor(s.name, tickets)
    const notDone = totalTasks - completed
    const completionPct = totalTasks ? Math.round((completed / totalTasks) * 100) : 0
    const score = performanceScore(completed, yos)
    const increment = incrementPercent(score)
    const promotion = promotionStatus(yos, score)
    return {
      ...s,
      yearsOfService: yos,
      totalTasks,
      completed,
      notDone,
      completionPct,
      score,
      increment,
      promotion,
    }
  })
}

export function dashboardTotals(tickets) {
  const total = tickets.length
  const completed = tickets.filter((t) => t.status === 'Completed').length
  const inProgress = tickets.filter((t) => t.status === 'In Progress').length
  const pending = tickets.filter((t) => t.status === 'Pending').length
  return { total, completed, inProgress, pending }
}

export function generateTicketId(date, existingTickets) {
  const d = date ? new Date(date) : new Date()
  const yy = String(d.getFullYear()).slice(-2)
  const prefix = `ICT-${yy}`
  const sameYear = existingTickets.filter((t) => t.id.startsWith(prefix))
  const nextNum = sameYear.length + 1
  return `${prefix}${String(nextNum).padStart(4, '0')}`
}
