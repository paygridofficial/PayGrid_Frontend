export type KycIdType = "NIN" | "BVN";

export interface KycFormValues {
  firstname: string;
  lastname: string;
  idType: KycIdType;
  idNumber: string;
  bankCode: string;
  accountNumber: string;
  accountName: string;
  bankName: string;
  consent: boolean;
}

export type KycField = keyof KycFormValues;

export interface KycErrors {
  firstname?: string;
  lastname?: string;
  idNumber?: string;
  bankCode?: string;
  accountNumber?: string;
  accountName?: string;
  consent?: string;
  form?: string;
}

// Body of POST /kyc/upload
export interface KycUploadPayload {
  firstname: string;
  lastname: string;
  kyc: {
    id: string;
    type: KycIdType;
    verification_consent: boolean;
  };
  bank: {
    bank_name: string;
    account_name: string;
    account_number: string;
    bank_code: string;
  };
}

export interface ResolveBankAccountPayload {
  bank: {
    bank_code: string;
    account_number: string;
  };
}

export type ResolveBankAccountResponse = {
  status: boolean;
  message: string;
  data: {
    message: string;
    bank: {
      bank_name: string;
      bank_code: string;
      account_number: string;
      account_name: string;
    };
  };
};
