export interface Enquiry {
  pharmacyName: string;
  ownerName: string;
  phone: string;
  city: string;
  pharmacyType: string;
  message: string;
}

/** Demo only: nothing is transmitted. Replace the body with a real request when a backend exists. */
export async function submitEnquiry(enquiry: Enquiry): Promise<{ demo: true; enquiry: Enquiry }> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { demo: true, enquiry };
}
