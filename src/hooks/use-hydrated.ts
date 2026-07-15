"use client";

import * as React from "react";

/**
 * Returns false during SSR and the first client render, then true once the
 * component has hydrated. Use it to gate UI that depends on client-only state
 * (e.g. the zustand-persisted cart) so server and client HTML match and React
 * doesn't throw a hydration mismatch.
 *
 * Implemented with useSyncExternalStore so there's no setState-in-effect.
 */
export function useHydrated(): boolean {
  return React.useSyncExternalStore(
    () => () => {},
    () => true, // client snapshot
    () => false // server snapshot
  );
}
