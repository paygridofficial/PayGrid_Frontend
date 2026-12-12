import type { AuthUser, LoginApiResponse } from "@/types/auth";

export function toAuthUser(data: LoginApiResponse): AuthUser {
  return {
    id: data.data.id,
    name: data.data.name,
    email: data.data.email,
    phoneNumber: data.data.phone_number,
    isEmailVerified: data.data.isVerified,
    isKycComplete: data.wallet?.kycStatus ?? false,
    role: data.data.role,
  };
}
