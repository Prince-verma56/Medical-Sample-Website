import { toPublished } from "@/lib/inventory";
import type { DemoState, Medicine, PharmacyProfile, PricingRow } from "@/types/pharmacy";

/** Every record in this file is fictional demonstration data. */

export const seedProfile: PharmacyProfile = {
  name: "CityCare Medicals",
  type: "retail",
  address: "Shop 12, Sample Market Road, Demo Nagar",
  city: "Lucknow, Uttar Pradesh",
  phone: "+91 00000 00000",
  openingHours: "Mon – Sun, 8:00 AM – 10:00 PM",
  directionsUrl: "",
  licenceNumber: "DEMO-UP-RTL-000123",
  licenceHolder: "Rakesh Sharma (Sample)",
  licenceValidUntil: "2029-03-31",
  pharmacist: {
    name: "Ananya Verma (Sample)",
    qualification: "B.Pharm",
    registrationNumber: "DEMO-PH-004567",
    designation: "Registered Pharmacist",
    photo: "",
  },
};

// name, brand (invented), generic, strength, category, quantity
const rows: [string, string, string, string, string, number][] = [
  ["Paracetamol Tablets", "Febrocet", "Paracetamol", "500 mg", "Pain Relief", 240],
  ["Ibuprofen Tablets", "Ibunova", "Ibuprofen", "400 mg", "Pain Relief", 96],
  ["Diclofenac Gel", "Flexigel", "Diclofenac Diethylamine", "1% w/w, 30 g", "Pain Relief", 8],
  ["Aceclofenac + Paracetamol", "Acenova-P", "Aceclofenac + Paracetamol", "100 mg + 325 mg", "Pain Relief", 0],
  ["Cetirizine Tablets", "Cetzora", "Cetirizine", "10 mg", "General Medicines", 150],
  ["Azithromycin Tablets", "Azimora", "Azithromycin", "500 mg", "General Medicines", 42],
  ["Amoxicillin Capsules", "Amoxira", "Amoxicillin", "500 mg", "General Medicines", 6],
  ["Metformin Tablets", "Glucora", "Metformin", "500 mg", "General Medicines", 180],
  ["Amlodipine Tablets", "Amlovia", "Amlodipine", "5 mg", "General Medicines", 120],
  ["Pantoprazole Tablets", "Pantovex", "Pantoprazole", "40 mg", "Digestive Care", 134],
  ["Oral Rehydration Salts", "Hydrovia", "ORS", "21.8 g sachet", "Digestive Care", 75],
  ["Antacid Suspension", "Calmacid", "Aluminium + Magnesium Hydroxide", "170 ml", "Digestive Care", 9],
  ["Domperidone Tablets", "Domstal-X", "Domperidone", "10 mg", "Digestive Care", 0],
  ["Povidone-Iodine Solution", "Iodocare", "Povidone-Iodine", "5%, 100 ml", "First Aid", 38],
  ["Adhesive Bandages", "QuickSeal", "Medicated Adhesive Strip", "Pack of 20", "First Aid", 60],
  ["Cotton Roll", "SoftWrap", "Absorbent Cotton", "100 g", "First Aid", 7],
  ["Hand Sanitiser", "PureHands", "Ethyl Alcohol", "70%, 100 ml", "Personal Care", 55],
  ["Moisturising Lotion", "Dermisoft", "Emollient Lotion", "200 ml", "Personal Care", 24],
];

export const seedPricing: PricingRow[] = [
  { id: "p1", manufacturer: "Sample Labs Pvt. Ltd.", brand: "Febrocet", generic: "Paracetamol 500 mg", ptr: 14.2, ptc: 18.5 },
  { id: "p2", manufacturer: "Demo Remedies", brand: "Azimora", generic: "Azithromycin 500 mg", ptr: 58, ptc: 71.5 },
  { id: "p3", manufacturer: "Example Pharma", brand: "Pantovex", generic: "Pantoprazole 40 mg", ptr: 62.75, ptc: 79 },
];

const DAY = 86_400_000;

export function createSeedState(now: number): DemoState {
  const iso = (daysAgo: number) => new Date(now - daysAgo * DAY).toISOString();
  const medicines: Medicine[] = rows.map(([name, brand, generic, strength, category, quantity], index) => ({
    id: `m${index + 1}`,
    name, brand, generic, strength, category, quantity,
    unavailable: false,
    createdAt: iso(40),
    updatedAt: iso(4),
  }));

  // The published snapshot lags slightly behind, so the weekly-update flow has something to review.
  const earlier = medicines
    .filter((m) => m.id !== "m18")
    .map((m) => (m.id === "m2" ? { ...m, quantity: 130 } : m.id === "m3" ? { ...m, quantity: 26 } : m));
  for (const m of medicines) if (["m2", "m3", "m18"].includes(m.id)) m.updatedAt = iso(1);
  medicines[17].createdAt = iso(1);

  const publishedAt = iso(3);
  return {
    version: 1,
    profile: seedProfile,
    profileUpdatedAt: publishedAt,
    settings: { lowStockThreshold: 10, showBrand: true, showGeneric: true, showStrength: true, showQuantity: false, showPricing: true },
    medicines,
    published: { publishedAt, medicines: earlier.map((m) => toPublished(m, 10)) },
    history: [
      { id: "h2", publishedAt, total: earlier.length, changes: [{ id: "m1", name: "Paracetamol Tablets 500 mg", kind: "updated", details: ["Quantity: 190 → 240"] }] },
      { id: "h1", publishedAt: iso(10), total: earlier.length, changes: [{ id: "m16", name: "Cotton Roll 100 g", kind: "added", details: ["18 units, In Stock"] }] },
    ],
    pricing: seedPricing,
  };
}

/** Fixed state for server rendering and marketing previews (deterministic across builds). */
export const previewState = createSeedState(Date.UTC(2026, 11, 28, 6, 30));
