import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** true on the client after hydration, false during SSR. */
export function useMounted() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false
  );
}
