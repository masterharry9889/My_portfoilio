import * as React from 'react'

export function ensureR3FCompatibility() {
  if (typeof window === 'undefined') return

  try {
    const r = React as any
    if (r && !Object.isFrozen(r) && Object.isExtensible(r)) {
      if (!r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED) {
        r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED =
          r.__CLIENT_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED || {}
      }
      if (!r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner) {
        r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner =
          r.__CLIENT_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED?.ReactCurrentOwner || { current: null }
      }
    }
  } catch (err) {
    // Ignore if React namespace is frozen by ESM bundler
  }
}
