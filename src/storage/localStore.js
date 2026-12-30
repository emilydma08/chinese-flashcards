import { freshState, mergeChange, normalizeState } from '../lib/progress.js'
import { createEmitter } from './createStore.js'

export const STORAGE_KEY = 'emily-chinese-flashcards-v1'

export function readLocalState() {
  try {
    return normalizeState(JSON.parse(localStorage.getItem(STORAGE_KEY)))
  } catch {
    return freshState()
  }
}

export function clearLocalState() {
  localStorage.removeItem(STORAGE_KEY)
}

/* Progress kept in this browser only. Used until Firebase is configured. */
export function createLocalStore() {
  const { getSnapshot, subscribe, update } = createEmitter({
    status: 'ready',
    state: readLocalState(),
    sync: 'local',
  })

  function save(state) {
    let sync = 'local'
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      sync = 'failed'
    }
    update({ state, sync })
    return state
  }

  /* Pick up changes made in another tab. */
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY || event.key === null) update({ state: readLocalState() })
  })

  return {
    getSnapshot,
    subscribe,
    apply: (change) => save(mergeChange(getSnapshot().state, change)),
    reset: () => save(freshState()),
  }
}
