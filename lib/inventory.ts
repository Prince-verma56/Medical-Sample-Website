import type { Medicine, PublishedMedicine, Snapshot, StockChange, StockStatus } from "@/types/pharmacy";

export const STATUS_LABEL: Record<StockStatus, string> = {
  in: "In Stock",
  low: "Low Stock",
  out: "Currently Unavailable",
};

export function getStockStatus(quantity: number, unavailable: boolean, threshold: number): StockStatus {
  if (unavailable || quantity <= 0) return "out";
  return quantity <= threshold ? "low" : "in";
}

export function toPublished(medicine: Medicine, threshold: number): PublishedMedicine {
  const { id, name, brand, generic, strength, category, quantity, unavailable } = medicine;
  return { id, name, brand, generic, strength, category, quantity, status: getStockStatus(quantity, unavailable, threshold) };
}

export function countByStatus(items: { status: StockStatus }[]) {
  const counts = { total: items.length, in: 0, low: 0, out: 0 };
  for (const item of items) counts[item.status] += 1;
  return counts;
}

export interface InventoryFilter {
  query: string;
  category: string;
  status: StockStatus | "all";
  /** Fields the search may match; hidden public fields are excluded. */
  fields?: ("name" | "brand" | "generic" | "strength")[];
}

export function filterInventory<T extends PublishedMedicine>(
  items: T[],
  { query, category, status, fields = ["name", "brand", "generic", "strength"] }: InventoryFilter,
): T[] {
  const needle = query.trim().toLowerCase();
  return items.filter(
    (item) =>
      (category === "all" || item.category === category) &&
      (status === "all" || item.status === status) &&
      (!needle || fields.some((field) => item[field].toLowerCase().includes(needle))),
  );
}

const FIELDS = { name: "Name", brand: "Brand", generic: "Generic name", strength: "Strength", category: "Category", quantity: "Quantity" } as const;

/** What would change on the public page if the current inventory were published. */
export function getPendingChanges(medicines: Medicine[], published: Snapshot, threshold: number): StockChange[] {
  const before = new Map(published.medicines.map((m) => [m.id, m]));
  const changes: StockChange[] = [];

  for (const medicine of medicines) {
    const next = toPublished(medicine, threshold);
    const prev = before.get(medicine.id);
    before.delete(medicine.id);
    const label = `${next.name} ${next.strength}`.trim();
    if (!prev) {
      changes.push({ id: next.id, name: label, kind: "added", details: [`${next.quantity} units, ${STATUS_LABEL[next.status]}`] });
      continue;
    }
    const details = (Object.keys(FIELDS) as (keyof typeof FIELDS)[])
      .filter((key) => prev[key] !== next[key])
      .map((key) => `${FIELDS[key]}: ${prev[key]} → ${next[key]}`);
    if (prev.status !== next.status) details.push(`Status: ${STATUS_LABEL[prev.status]} → ${STATUS_LABEL[next.status]}`);
    if (details.length) changes.push({ id: next.id, name: label, kind: "updated", details });
  }

  for (const gone of before.values()) {
    changes.push({ id: gone.id, name: `${gone.name} ${gone.strength}`.trim(), kind: "removed", details: ["Will be removed from the public list"] });
  }
  return changes;
}
