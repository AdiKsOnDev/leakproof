/** Rewrites an old `/#/path` URL to `/path`; returns whether it did */
export function migrateLegacyHashRoute() {
  const legacyPath = window.location.hash.match(/^#(\/.*)$/)?.[1]

  if (!legacyPath) {
    return false
  }

  window.history.replaceState(null, '', legacyPath)
  return true
}
