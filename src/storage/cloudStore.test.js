import { beforeEach, expect, test, vi } from 'vitest'

/* Firebase is replaced here, so these tests cover our decisions about what to save
   and when, not Firebase itself. */
const fake = vi.hoisted(() => ({ setDoc: vi.fn(() => Promise.resolve()) }))
vi.mock('firebase/app', () => ({ initializeApp: () => ({}) }))
vi.mock('firebase/auth', () => ({
  getAuth: () => ({}),
  onAuthStateChanged: (_auth, callback) => { fake.setUser = callback },
  signInWithEmailAndPassword: vi.fn(),
  signOut: vi.fn(),
  sendPasswordResetEmail: vi.fn(),
}))
vi.mock('firebase/firestore', () => ({
  initializeFirestore: () => ({}),
  persistentLocalCache: () => ({}),
  persistentMultipleTabManager: () => ({}),
  doc: (_db, ...path) => path.join('/'),
  onSnapshot: (_ref, _options, next, fail) => {
    fake.next = next
    fake.fail = fail
    return vi.fn()
  },
  setDoc: fake.setDoc,
}))

const { createCloudStore } = await import('./cloudStore.js')
const { STORAGE_KEY } = await import('./localStore.js')
const { freshState } = await import('../lib/progress.js')

const TODAY = '2026-12-30'
const record = { level: 1, dueDate: '2027-01-01', introducedDate: TODAY, lastReviewedDate: TODAY }
const snapshot = (data, { fromCache = false, hasPendingWrites = false } = {}) => ({
  exists: () => data !== undefined,
  data: () => data,
  metadata: { fromCache, hasPendingWrites },
})

let store
beforeEach(() => {
  const saved = new Map()
  vi.stubGlobal('localStorage', {
    getItem: (key) => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value),
    removeItem: (key) => saved.delete(key),
  })
  fake.setDoc.mockClear()
  store = createCloudStore({})
  fake.setUser({ uid: 'user-1', email: 'someone@example.com' })
})

test('an empty offline cache is never treated as a new account', () => {
  fake.next(snapshot(undefined, { fromCache: true }))
  expect(store.getSnapshot().status).toBe('waiting')
  expect(fake.setDoc).not.toHaveBeenCalled()
})

test('a new account starts blank without writing, so it cannot erase another device', () => {
  fake.next(snapshot(undefined))
  expect(store.getSnapshot()).toMatchObject({ status: 'ready', state: freshState() })
  expect(fake.setDoc).not.toHaveBeenCalled()
})

test('a new account takes over progress already saved in this browser', () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ cards: { 'w11-03': record } }))
  fake.next(snapshot(undefined))
  const [, data, options] = fake.setDoc.mock.calls[0]
  expect(data.cards).toEqual({ 'w11-03': record })
  /* An empty group would erase that group on the server, even when merging. */
  expect(Object.values(data).every((part) => Object.keys(part).length > 0)).toBe(true)
  expect(options).toEqual({ merge: true })
})

test('only starting over replaces the whole record', () => {
  fake.next(snapshot({ cards: { 'w11-03': record } }))
  store.reset()
  expect(fake.setDoc).toHaveBeenCalledWith('progress/user-1', freshState(), {})
  expect(store.getSnapshot().state).toEqual(freshState())
})

test('existing cloud progress wins over progress saved in this browser', () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ cards: { 'w11-03': record } }))
  fake.next(snapshot({ cards: {} }))
  expect(store.getSnapshot().state.cards).toEqual({})
  expect(fake.setDoc).not.toHaveBeenCalled()
})

test('an answer sends only its own card and round, and keeps rounds from other devices', () => {
  const elsewhere = { correct: 20, wrong: 4, done: true }
  fake.next(snapshot({ cards: {}, days: { [TODAY]: { elsewhere } } }))
  const change = { cards: { 'w11-03': record }, days: { [TODAY]: { here: { correct: 1, wrong: 0, done: false } } } }
  store.apply(change)
  expect(fake.setDoc).toHaveBeenCalledWith('progress/user-1', change, { merge: true })
  expect(store.getSnapshot().state.days[TODAY]).toEqual({ elsewhere, here: change.days[TODAY].here })
})

test('sync status reflects unsent changes and lost connections', () => {
  const syncAfter = (metadata) => {
    fake.next(snapshot({ cards: {} }, metadata))
    return store.getSnapshot().sync
  }
  expect(syncAfter({ hasPendingWrites: true, fromCache: true })).toBe('pending')
  expect(syncAfter({ fromCache: true })).toBe('offline')
  expect(syncAfter({})).toBe('saved')
})

test('signing out clears the progress on screen', () => {
  fake.next(snapshot({ cards: { 'w11-03': record } }))
  fake.setUser(null)
  expect(store.getSnapshot()).toMatchObject({ status: 'signedOut', state: null })
})
