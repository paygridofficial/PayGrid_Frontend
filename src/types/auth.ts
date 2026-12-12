export interface RegisterPayload {
  name: string;
  email: string;
  phone_number: string;
  address: string;
  password: string;
}

export type RegisterField = keyof RegisterPayload | "terms";

export interface RegisterErrors {
  name?: string;
  email?: string;
  phone_number?: string;
  address?: string;
  password?: string;
  terms?: string;
  form?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export type LoginField = "email" | "password";

export interface LoginErrors {
  email?: string;
  password?: string;
  form?: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ForgotPasswordErrors {
  email?: string;
  form?: string;
}

export interface ResetPasswordPayload {
  password: string;
  confirmPassword: string;
}

export type ResetPasswordField = keyof ResetPasswordPayload;

export interface ResetPasswordErrors {
  password?: string;
  confirmPassword?: string;
  form?: string;
}

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  isEmailVerified: boolean;
  isKycComplete: boolean;
  role: string;
};

export type AuthWallet = {
  _id: string;
  businessId: string;
  balance: number;
  pendingBalance: number;
  kycStatus: boolean;
  currency: string;
  walletStatus: string;
  createdAt: string;
  updatedAt: string;
};

export type LoginApiResponse = {
  status: boolean;
  message: string;
  accessToken: string;
  data: {
    id: string;
    name: string;
    email: string;
    phone_number: string;
    isVerified: boolean;
    role: string;
  };
  wallet: AuthWallet;
};

export type LoginResult = {
  accessToken: string;
  user: AuthUser;
  wallet: AuthWallet;
};

export interface ApiMessageResponse {
  status: boolean;
  message: string;
}
export interface KycApiMessageResponse {
  status: boolean;
  message: {
    message: string;
    wallet: AuthWallet;
  };
}

export type KycUploadResult = {
  message: string;
  wallet: AuthWallet;
};

export interface VerifyOtpPayload {
  email: string;
  otp: string;
}

export interface VerifyOtpErrors {
  otp?: string;
  form?: string;
}

export interface ResendOtpPayload {
  email: string;
  password: string;
}

export interface ResetPasswordRequest {
  email: string;
  password?: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordFormValues {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

export type ChangePasswordField = keyof ChangePasswordFormValues;

export interface ChangePasswordErrors {
  currentPassword?: string;
  newPassword?: string;
  confirmNewPassword?: string;
  form?: string;
}
