import { initializeApp } from 'firebase/app'
import {
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import {
  doc,
  initializeFirestore,
  onSnapshot,
  persistentLocalCache,
  persistentMultipleTabManager,
  setDoc,
} from 'firebase/firestore'
import { freshState, hasProgress, mergeChange, normalizeState } from '../lib/progress.js'
import { createEmitter } from './createStore.js'
import { clearLocalState, readLocalState } from './localStore.js'

/* Progress in one Firestore document per user, with an offline copy on the device.

   status: "loading"   waiting for Firebase
           "signedOut"
           "waiting"   signed in, but this device has no copy yet and is offline
           "ready"
           "error"
   sync:   "saved" | "pending" (not sent yet) | "offline" | "failed" */
export function createCloudStore(config) {
  const app = initializeApp(config)
  const auth = getAuth(app)
  const db = initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
  })
  const { getSnapshot, subscribe, update } = createEmitter({ status: 'loading', state: null, sync: 'saved' })

  let ref = null
  let stopListening = () => {}

  function write(data, options) {
    /* While offline this promise stays open until the write is sent, so never wait on it. */
    setDoc(ref, data, options).catch((error) => {
      console.error('Could not save progress', error)
      update({ sync: 'failed' })
    })
  }

  /* The server has nothing for this account yet. Another device may be signing in at the
     same moment, so never write a blank record here (the first answer creates one), and
     merge progress already in this browser rather than replacing what is there. */
  function startAccount() {
    const local = readLocalState()
    if (hasProgress(local)) {
      const filled = Object.entries(local).filter(([, part]) => Object.keys(part).length > 0)
      write(Object.fromEntries(filled), { merge: true })
      update({ status: 'ready', state: local })
    } else {
      update({ status: 'ready', state: freshState() })
    }
  }

  function receive(snapshot) {
    const { fromCache, hasPendingWrites } = snapshot.metadata
    if (snapshot.exists()) {
      const sync = hasPendingWrites ? 'pending' : fromCache ? 'offline' : 'saved'
      update({ status: 'ready', state: normalizeState(snapshot.data()), sync })
    } else if (fromCache) {
      /* An empty cache says nothing about what is on the server. Treating it as a new
         account would overwrite real progress with a blank one. */
      update({ status: 'waiting' })
    } else {
      startAccount()
    }
  }

  onAuthStateChanged(auth, (user) => {
    stopListening()
    stopListening = () => {}
    if (!user) {
      ref = null
      update({ status: 'signedOut', state: null, email: null })
      return
    }
    ref = doc(db, 'progress', user.uid)
    update({ status: 'loading', email: user.email })
    stopListening = onSnapshot(ref, { includeMetadataChanges: true }, receive, (error) => {
      console.error('Could not load progress', error)
      update({ status: 'error', error: error.code })
    })
  })

  return {
    getSnapshot,
    subscribe,
    apply(change) {
      /* Show the result right away; Firestore's own snapshot follows. */
      const state = mergeChange(getSnapshot().state, change)
      update({ state })
      write(change, { merge: true })
      return state
    },
    reset() {
      const state = freshState()
      clearLocalState()
      update({ state })
      write(state, {}) /* replaces everything, on purpose */
      return state
    },
    signIn: (email, password) => signInWithEmailAndPassword(auth, email, password),
    signOut: () => signOut(auth),
    resetPassword: (email) => sendPasswordResetEmail(auth, email),
  }
}
