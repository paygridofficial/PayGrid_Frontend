export function getApiErrorMessage(err: unknown, fallback: string): string {
    if (typeof err === "object" && err !== null && "data" in err) {
        const data = (err as {data?: unknown}).data
        if (typeof data === "object" && data !== null && "message" in data) {
            const message = (data as {message?: unknown}).message
            if (typeof message === "string") return message
        }
    }

    return fallback
}