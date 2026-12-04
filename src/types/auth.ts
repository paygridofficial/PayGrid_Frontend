export interface RegisterPayload {
    name: string;
    email: string;
    phone_number: string;
    address: string;
    password: string
}

export type RegisterField = keyof RegisterPayload | "terms";

export interface RegisterErrors {
    name?: string;
    email?: string;
    phone_number?: string;
    address?: string;
    password?: string;
    terms?: string;
    form?: string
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