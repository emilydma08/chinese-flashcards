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

/* The seven days, Monday to Sunday, of the week that holds this date. */
export function weekOf(key) {
  const sinceMonday = (parseKey(key).getDay() + 6) % 7
  return Array.from({ length: 7 }, (_, i) => addDays(key, i - sinceMonday))
}

export function weekday(key, style) {
  return parseKey(key).toLocaleDateString('en-US', { weekday: style })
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

/* 4500 seconds -> [{ value: 1, unit: 'hr' }, { value: 15, unit: 'min' }] */
export function durationParts(seconds) {
  if (seconds > 0 && seconds < 60) return [{ value: seconds, unit: 'sec' }]
  const minutes = Math.round(seconds / 60)
  const hours = Math.floor(minutes / 60)
  if (hours === 0) return [{ value: minutes, unit: 'min' }]
  return [{ value: hours, unit: 'hr' }, ...(minutes % 60 ? [{ value: minutes % 60, unit: 'min' }] : [])]
}

/* 84 seconds -> "1:24" */
export function clockText(seconds) {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor(seconds / 60) % 60
  return `${hours ? `${hours}:${pad(minutes)}` : minutes}:${pad(seconds % 60)}`
}
