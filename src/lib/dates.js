/* Dates are local calendar days written as "yyyy-mm-dd", so they sort and compare as text. */

const pad = (n) => String(n).padStart(2, '0')

export function toKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function todayKey() {
  return toKey(new Date())
}

/* Noon avoids landing on the wrong day when the clocks change. */
function parseKey(key) {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day, 12)
}

export function addDays(key, days) {
  const date = parseKey(key)
  date.setDate(date.getDate() + days)
  return toKey(date)
}

export function friendlyDate(key, today) {
  if (key <= today) return 'today'
  if (key === addDays(today, 1)) return 'tomorrow'
  return parseKey(key).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

export function shortDate(key, today) {
  if (key <= today) return 'today'
  if (key === addDays(today, 1)) return 'tomorrow'
  return parseKey(key).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
