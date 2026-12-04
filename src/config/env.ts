const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
const useMocks = process.env.NEXT_PUBLIC_USE_MOCKS === "true"

if (!useMocks && !apiBaseUrl) {
    throw new Error(
        "NEXT_PUBLIC_API_BASE_URL is not set. Add it to .env.local, " +
      "or set NEXT_PUBLIC_USE_MOCKS=true."
    )
}

export const env = {
    apiBaseUrl: (apiBaseUrl ?? "").replace(/\/+$/, ""),
    useMocks
} as const