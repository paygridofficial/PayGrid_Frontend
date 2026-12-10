export type SettingsTab = "profile" | "password";

export type MerchantProfilePayload = {
  name: string;
  phone_number: string;
  address: string;
  image?: File;
};

export type ChangePasswordPayload = {
  current_password: string;
  new_password: string;
  confirm_password: string;
};

export type SettingsInitialValues = {
  name?: string;
  phone_number?: string;
  address?: string;
  image?: string | null;
};
