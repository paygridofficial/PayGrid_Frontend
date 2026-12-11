import type { AuthUser, LoginApiResponse } from "@/types/auth";

export function toAuthUser(data: LoginApiResponse["data"]): AuthUser {
  return {
    id: data.id,
    name: data.name,
    email: data.email,
    phoneNumber: data.phone_number,
    isEmailVerified: data.isVerified,
    role: data.role,
  };
}
