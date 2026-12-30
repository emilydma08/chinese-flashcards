/* Shared plumbing for both stores: a snapshot that React can subscribe to. */
export function createEmitter(initial) {
  let snapshot = initial
  const listeners = new Set()
  return {
    getSnapshot: () => snapshot,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    update(changes) {
      snapshot = { ...snapshot, ...changes }
      listeners.forEach((listener) => listener())
    },
  }
}
