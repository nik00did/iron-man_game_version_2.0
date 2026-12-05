import type { ScoreRecord } from "../components/scoreHud/records.ts"
import { normalizeUsername } from "../components/username.ts"

function apiBaseUrl(): string | null {
    const value = import.meta.env.VITE_API_URL

    if (typeof value !== "string")
        return null

    const trimmed = value.trim().replace(/\/$/, "")

    return trimmed.length > 0 ? trimmed : null
}

function toRecord(value: unknown): ScoreRecord | null {
    if (!value || typeof value !== "object")
        return null

    const record = value as { username?: unknown; score?: unknown; createdAt?: unknown }
    const username = normalizeUsername(record.username)

    if (!username)
        return null

    if (typeof record.score !== "number" || !Number.isFinite(record.score))
        return null

    const createdAt =
        typeof record.createdAt === "string" ? record.createdAt : undefined

    return createdAt
        ? { username, score: Math.floor(record.score), createdAt }
        : { username, score: Math.floor(record.score) }
}

export function isApiConfigured(): boolean {
    return apiBaseUrl() !== null
}

export async function fetchTopScores(): Promise<ScoreRecord[] | null> {
    const base = apiBaseUrl()

    if (!base)
        return null

    try {
        const response = await fetch(`${base}/scores`)

        if (!response.ok)
            return null

        const body: unknown = await response.json()

        if (!body || typeof body !== "object" || !("scores" in body))
            return null

        const scores = (body as { scores: unknown }).scores

        if (!Array.isArray(scores))
            return null

        return scores
            .map(toRecord)
            .filter((record): record is ScoreRecord => record !== null)
    } catch {
        return null
    }
}

export async function postScore(
    score: number,
    username: string,
): Promise<ScoreRecord[] | null> {
    const base = apiBaseUrl()

    if (!base)
        return null

    try {
        const response = await fetch(`${base}/scores`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ score, username }),
        })

        if (!response.ok)
            return null

        const body: unknown = await response.json()

        if (!body || typeof body !== "object" || !("scores" in body))
            return null

        const scores = (body as { scores: unknown }).scores

        if (!Array.isArray(scores))
            return null

        return scores
            .map(toRecord)
            .filter((record): record is ScoreRecord => record !== null)
    } catch {
        return null
    }
}
