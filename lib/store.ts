import { createSeedState, previewState } from "@/data/mock/seed";
import { getPendingChanges, toPublished } from "@/lib/inventory";
import type { DemoState, MedicineInput, PharmacyProfile, PricingInput, Settings } from "@/types/pharmacy";

/** Demo persistence: one localStorage record per browser. Swap this module for API calls later. */
const KEY = "pharmaprofile:v1";
const listeners = new Set<() => void>();
let cache: DemoState | null = null;

// crypto.randomUUID is unavailable on plain-http LAN addresses used for phone demos.
const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
const nowIso = () => new Date().toISOString();

function persist(state: DemoState) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage blocked or full: the demo keeps working in memory.
  }
}

function load(): DemoState {
  try {
    const stored = JSON.parse(window.localStorage.getItem(KEY) ?? "null") as DemoState | null;
    if (stored?.version === 1) return stored;
  } catch {
    // Unreadable record: start again from the sample data.
  }
  const seed = createSeedState(Date.now());
  persist(seed);
  return seed;
}

export const getSnapshot = () => (cache ??= load());
export const getServerSnapshot = () => previewState;

export function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function commit(next: DemoState) {
  cache = next;
  persist(next);
  listeners.forEach((listener) => listener());
}

const update = (recipe: (state: DemoState) => Partial<DemoState>) => {
  const state = getSnapshot();
  commit({ ...state, ...recipe(state) });
};

export const actions = {
  saveProfile: (profile: PharmacyProfile) => update(() => ({ profile, profileUpdatedAt: nowIso() })),
  saveSettings: (patch: Partial<Settings>) => update((s) => ({ settings: { ...s.settings, ...patch } })),

  saveMedicine: (input: MedicineInput, id?: string) =>
    update((s) => ({
      medicines: id
        ? s.medicines.map((m) => (m.id === id ? { ...m, ...input, updatedAt: nowIso() } : m))
        : [{ ...input, id: newId(), createdAt: nowIso(), updatedAt: nowIso() }, ...s.medicines],
    })),
  patchMedicine: (id: string, patch: Partial<MedicineInput>) =>
    update((s) => ({ medicines: s.medicines.map((m) => (m.id === id ? { ...m, ...patch, updatedAt: nowIso() } : m)) })),
  deleteMedicine: (id: string) => update((s) => ({ medicines: s.medicines.filter((m) => m.id !== id) })),

  publish: () =>
    update((s) => {
      const { lowStockThreshold } = s.settings;
      const publishedAt = nowIso();
      const medicines = s.medicines.map((m) => toPublished(m, lowStockThreshold));
      const changes = getPendingChanges(s.medicines, s.published, lowStockThreshold);
      return {
        published: { publishedAt, medicines },
        history: [{ id: newId(), publishedAt, total: medicines.length, changes }, ...s.history].slice(0, 20),
      };
    }),

  savePricing: (input: PricingInput, id?: string) =>
    update((s) => ({
      pricing: id ? s.pricing.map((r) => (r.id === id ? { ...input, id } : r)) : [...s.pricing, { ...input, id: newId() }],
    })),
  deletePricing: (id: string) => update((s) => ({ pricing: s.pricing.filter((r) => r.id !== id) })),

  reset: () => commit(createSeedState(Date.now())),
};
