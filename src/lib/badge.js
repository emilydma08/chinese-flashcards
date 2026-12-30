/* When installed on a Home Screen, show the number of due reviews on the icon.
   Browsers without badges, or that refuse them, are simply skipped. */
export async function updateBadge(count) {
  if (!('setAppBadge' in navigator)) return
  try {
    await (count > 0 ? navigator.setAppBadge(count) : navigator.clearAppBadge())
  } catch {
    /* not installed, or no permission */
  }
}
