import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** True on the client after hydration, false during server rendering. */
export default function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
}
