import { AuthUser, LoginApiResponse } from "@/types/auth";

export function toAuthUser(data: LoginApiResponse["data"]): AuthUser {
    return {
        id: data.id,
        businessName: data.name,
        email: data.email,
        phoneNumber: data.phone_number,
        isEmailVerified: data.isVerified,
        isKycComplete: data.isActivated,
        role: data.role
    }
}