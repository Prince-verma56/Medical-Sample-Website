export type PharmacyType = "retail" | "hospital";
export type StockStatus = "in" | "low" | "out";

export interface Pharmacist {
  name: string;
  qualification: string;
  registrationNumber: string;
  designation: string;
  /** Small data URL chosen in the dashboard; empty shows a placeholder. */
  photo: string;
}

export interface PharmacyProfile {
  name: string;
  type: PharmacyType;
  address: string;
  city: string;
  phone: string;
  openingHours: string;
  directionsUrl: string;
  licenceNumber: string;
  licenceHolder: string;
  licenceValidUntil: string;
  pharmacist: Pharmacist;
}

export interface MedicineInput {
  name: string;
  brand: string;
  generic: string;
  strength: string;
  category: string;
  quantity: number;
  unavailable: boolean;
}

export interface Medicine extends MedicineInput {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface PublishedMedicine {
  id: string;
  name: string;
  brand: string;
  generic: string;
  strength: string;
  category: string;
  quantity: number;
  status: StockStatus;
}

export interface Snapshot {
  publishedAt: string;
  medicines: PublishedMedicine[];
}

export interface StockChange {
  id: string;
  name: string;
  kind: "added" | "updated" | "removed";
  details: string[];
}

export interface PublishRecord {
  id: string;
  publishedAt: string;
  total: number;
  changes: StockChange[];
}

export interface PricingInput {
  manufacturer: string;
  brand: string;
  generic: string;
  ptr: number;
  ptc: number;
}

export interface PricingRow extends PricingInput {
  id: string;
}

export interface Settings {
  lowStockThreshold: number;
  showBrand: boolean;
  showGeneric: boolean;
  showStrength: boolean;
  showQuantity: boolean;
  showPricing: boolean;
}

export interface DemoState {
  version: 1;
  profile: PharmacyProfile;
  profileUpdatedAt: string;
  settings: Settings;
  medicines: Medicine[];
  published: Snapshot;
  history: PublishRecord[];
  pricing: PricingRow[];
}
