import { OrderStatus } from "./overview";

export type CreatePaymentRequestInput = {
  name: string;
  description?: string;
  quantity: number;
  unit_price: number;
  pictures: File[];
  duration: number;
};

export type PaymentRequestFormValues = {
  name: string;
  description?: string;
  quantity: string;
  unit_price: string;
  pictures: File[];
  duration: string;
};

export type PaymentRequestErrors = Partial<
  Record<"name" | "quantity" | "unit_price" | "pictures" | "duration", string>
>;

export type PaymentRequestStatus = OrderStatus;

export type PaymentRequest = {
  id: string;
  reference: string;
  name: string;
  item: {
    quantity: number;
    unit_price: number;
  };
  transactionStatus: PaymentRequestStatus;
  createdAt: string;
};

export type CreatePaymentRequestApiResponse = {
  status: boolean;
  message: string;
  data: {
    reference: string;
    url: string;
    expiresInSeconds: number;
  };
};

export type CreatedPaymentLink = {
  reference: string;
  url: string;
  expiresAt: string;
};
