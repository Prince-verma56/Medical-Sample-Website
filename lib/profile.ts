import type { PharmacyProfile } from "@/types/pharmacy";

export type ProfileErrors = Partial<Record<string, string>>;

const REQUIRED: [string, (p: PharmacyProfile) => string, string][] = [
  ["name", (p) => p.name, "Pharmacy name"],
  ["address", (p) => p.address, "Address"],
  ["city", (p) => p.city, "City"],
  ["phone", (p) => p.phone, "Contact number"],
  ["openingHours", (p) => p.openingHours, "Opening hours"],
  ["licenceNumber", (p) => p.licenceNumber, "Drug licence number"],
  ["licenceHolder", (p) => p.licenceHolder, "Licence holder name"],
  ["pharmacist.name", (p) => p.pharmacist.name, "Pharmacist name"],
  ["pharmacist.qualification", (p) => p.pharmacist.qualification, "Qualification"],
  ["pharmacist.registrationNumber", (p) => p.pharmacist.registrationNumber, "Registration number"],
  ["pharmacist.designation", (p) => p.pharmacist.designation, "Designation"],
];

export const isPhone = (value: string) => /^\+?[\d\s-]{10,16}$/.test(value.trim());

export function validateProfile(profile: PharmacyProfile): ProfileErrors {
  const errors: ProfileErrors = {};
  for (const [key, read, label] of REQUIRED) if (!read(profile).trim()) errors[key] = `${label} is required.`;
  if (!errors.phone && !isPhone(profile.phone)) errors.phone = "Enter a valid contact number.";
  if (profile.directionsUrl && !/^https:\/\//i.test(profile.directionsUrl))
    errors.directionsUrl = "Use a link that starts with https://";
  return errors;
}

/** Share of public-profile fields that are filled in. */
export function profileCompletion(profile: PharmacyProfile): number {
  const values = [
    ...REQUIRED.map(([, read]) => read(profile)),
    profile.licenceValidUntil,
    profile.directionsUrl,
    profile.pharmacist.photo,
  ];
  return Math.round((values.filter((v) => v.trim()).length / values.length) * 100);
}
