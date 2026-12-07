export type StartPaymentApiResponse = {
  status: boolean;
  message: string;
  data: {
    reference: string;
    checkout_url: string;
    paymentStatus: string;
  };
};

export type StartedPayment = {
  transactionReference: string;
  checkoutUrl: string;
  paymentStatus: string;
};

export type StartPaymentInput = {
  reference: string;
  name: string;
  email: string;
};

export type PayFormValues = { name: string; email: string };
export type PayFormErrors = Partial<Record<keyof PayFormValues, string>>;
