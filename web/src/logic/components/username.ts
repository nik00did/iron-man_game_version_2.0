import { USERNAME } from "../../constants.ts"

export function normalizeUsername(value: unknown): string | null {
    if (typeof value !== "string")
        return null

    const username = value.trim()

    if (
        username.length < USERNAME.MIN_LENGTH ||
        username.length > USERNAME.MAX_LENGTH
    )
        return null

    if (!USERNAME.PATTERN.test(username))
        return null

    return username
}

export function getUsername(): string | null {
    try {
        return normalizeUsername(localStorage.getItem(USERNAME.STORAGE_KEY))
    } catch {
        return null
    }
}

export function setUsername(value: string): string | null {
    const username = normalizeUsername(value)

    if (!username)
        return null

    try {
        localStorage.setItem(USERNAME.STORAGE_KEY, username)
    } catch {
        // private mode or quota — still return validated username for this session
    }

    return username
}

export function usernameErrorMessage(value: string): string | null {
    const trimmed = value.trim()

    if (!trimmed)
        return "Enter a username"

    if (trimmed.length < USERNAME.MIN_LENGTH)
        return `At least ${USERNAME.MIN_LENGTH} characters`

    if (trimmed.length > USERNAME.MAX_LENGTH)
        return `At most ${USERNAME.MAX_LENGTH} characters`

    if (!USERNAME.PATTERN.test(trimmed))
        return "Use letters, numbers, and underscore only"

    return null
}
