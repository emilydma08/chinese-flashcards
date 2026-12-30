import { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react'
import { todayKey } from '../lib/dates.js'
import { createCloudStore } from './cloudStore.js'
import { firebaseConfig } from './firebaseConfig.js'
import { createLocalStore } from './localStore.js'

const store = firebaseConfig ? createCloudStore(firebaseConfig) : createLocalStore()
const ProgressContext = createContext(null)

/* An installed app can stay open for days, so check the date whenever it comes back. */
function useToday() {
  const [today, setToday] = useState(todayKey)
  useEffect(() => {
    const check = () => setToday(todayKey())
    const timer = setInterval(check, 60_000)
    document.addEventListener('visibilitychange', check)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
  return today
}

export function ProgressProvider({ children }) {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot)
  const today = useToday()
  return <ProgressContext value={{ ...snapshot, today, store }}>{children}</ProgressContext>
}

/* { status, state, sync, email, error, today, store } */
export function useProgress() {
  return useContext(ProgressContext)
}
