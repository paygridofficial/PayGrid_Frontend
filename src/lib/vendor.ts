import type { AuthUser, AuthWallet } from "@/types/auth";

export const canWithdraw = (wallet: AuthWallet | null) =>
  Boolean(wallet && wallet.kycStatus && wallet.balance > 0);

export const needsEmailVerification = (user: AuthUser) => !user.isEmailVerified;
