"use client";

import { useSyncExternalStore } from "react";
import { getServerSnapshot, getSnapshot, subscribe } from "@/lib/store";

const noop = () => () => {};
let loadedAt: number | null = null;

export const useDemo = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
/** False during server render and hydration, true once browser data is available. */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);
export const useOrigin = () => useSyncExternalStore(noop, () => window.location.origin, () => "");
export const useNow = () => useSyncExternalStore(noop, () => (loadedAt ??= Date.now()), () => null);
