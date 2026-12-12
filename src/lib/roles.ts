/** The role string the API sends for PayGrid staff. Change it here if your backend uses another one. */
export const ADMIN_ROLE = "admin";

export function isAdminRole(role?: string | null): boolean {
  return role?.trim().toLowerCase() === ADMIN_ROLE;
}

export const ADMIN_HOME = "/admin/disputes";

/** Where a signed-in user belongs after logging in. */
export function homeFor(
  user?: { role?: string; isKycComplete?: boolean } | null,
): string {
  if (isAdminRole(user?.role)) return ADMIN_HOME;

  if (user && !user.isKycComplete) {
    return "/dashboard/verification";
  }

  return "/dashboard";
}
