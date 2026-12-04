import { AuthUser } from "@/types/auth";

export const canWithdraw = (user: AuthUser) => user.isKycComplete;

export const needsEmailVerification = (user: AuthUser) => !user.isEmailVerified