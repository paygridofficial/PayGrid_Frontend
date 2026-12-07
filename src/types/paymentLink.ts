// PROPOSED shape for the public "get a payment link" endpoint. Not agreed with
// the backend yet: send this to your colleague and adjust to what he returns.
export type PaymentLinkStatus = "active" | "expired" | "paid" | "cancelled";

export type PaymentLinkDetails = {
  reference: string;
  itemName: string;
  description?: string;
  quantity: number;
  unitPrice: number; // naira, one item
  pictures: string[]; // image URLs
  vendorName: string;
  vendorVerified: boolean;
  status: PaymentLinkStatus;
  expiresAt: string | null; // ISO date-time
};

export interface PaymentLinkApiResponse {
  status: boolean;
  data: {
    reference: string;
    item: {
      name: string;
      description: string;
      quantity: number;
      unit_price: number;
      pictures: { url: string; public_id: string }[];
    };
    total_price: number;
    businessName: string;
    expiresInSeconds: number;
  };
}
