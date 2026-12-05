export type CreatePaymentRequestInput = {
  name: string;
  description?: string;
  quantity: number;
  unit_price: number;
  pictures: File[];
};

export type PaymentRequestFormValues = {
  name: string;
  description?: string;
  quantity: string;
  unit_price: string;
  pictures: File[];
};

export type PaymentRequestErrors = Partial<
  Record<"name" | "quantity" | "unit_price" | "pictures", string>
>;
