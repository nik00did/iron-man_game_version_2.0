const DEFAULT_WEB_ORIGINS = [
    "https://nik00did.github.io",
] as const

export function parseWebOrigins(
    value: string | undefined = process.env.WEB_ORIGINS,
): string[] {
    const raw = value?.trim()
        ? value
        : DEFAULT_WEB_ORIGINS.join(",")

    return raw
        .split(",")
        .map((origin) => origin.trim())
        .filter((origin) => origin.length > 0)
}

function isLocalWebOrigin(origin: string): boolean {
    try {
        const url = new URL(origin)

        if (url.protocol !== "http:")
            return false

        if (url.hostname !== "localhost" && url.hostname !== "127.0.0.1")
            return false

        const port = Number(url.port || "80")

        // Vite may bump 5173 → 5174+ when the default port is busy
        return port >= 5173 && port <= 5199
    } catch {
        return false
    }
}

export function isAllowedOrigin(origin: string | undefined): boolean {
    if (!origin)
        return true

    if (isLocalWebOrigin(origin))
        return true

    return parseWebOrigins().includes(origin)
}
