/* Counts the time spent on a round's cards. It stops by itself after a minute without a
   tap or key press, so a page left open doesn't add hours. */
export const IDLE_MS = 60_000

export function createStopwatch(seconds = 0, now = () => performance.now()) {
  let counted = seconds * 1000
  let from = null /* null while stopped */

  /* Every touch restarts the count, so `from` is also the last sign of activity. */
  const running = () => (from === null ? 0 : Math.min(Math.max(now() - from, 0), IDLE_MS))

  return {
    /* Start, or show that someone is still here. */
    touch() {
      counted += running()
      from = now()
    },
    stop() {
      counted += running()
      from = null
    },
    seconds: () => Math.floor((counted + running()) / 1000),
    isPaused: () => from === null || running() >= IDLE_MS,
  }
}
