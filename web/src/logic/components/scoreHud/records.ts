import { SCORE_HUD } from "../../../constants.ts"
import { normalizeUsername } from "../username.ts"

export type ScoreRecord = {
    username: string
    score: number
    createdAt?: string
}

function toScore(value: unknown): number | null {
    if (typeof value !== "number" || !Number.isFinite(value))
        return null

    return Math.floor(value)
}

function toRecord(value: unknown): ScoreRecord | null {
    if (typeof value === "number") {
        const score = toScore(value)

        if (score === null)
            return null

        return { username: "player", score }
    }

    if (!value || typeof value !== "object")
        return null

    const record = value as { username?: unknown; score?: unknown; createdAt?: unknown }
    const username = normalizeUsername(record.username) ?? "player"
    const score = toScore(record.score)

    if (score === null)
        return null

    const createdAt =
        typeof record.createdAt === "string" ? record.createdAt : undefined

    return createdAt ? { username, score, createdAt } : { username, score }
}

function sortAndCap(records: ScoreRecord[]): ScoreRecord[] {
    return [...records]
        .sort((a, b): number => b.score - a.score)
        .slice(0, SCORE_HUD.MAX_RECORDS)
}

export function getTopScores(): ScoreRecord[] {
    try {
        const stored = localStorage.getItem(SCORE_HUD.STORAGE_KEY)

        if (!stored)
            return []

        const parsed: unknown = JSON.parse(stored)

        if (!Array.isArray(parsed))
            return []

        return sortAndCap(
            parsed
                .map(toRecord)
                .filter((record): record is ScoreRecord => record !== null),
        )
    } catch {
        return []
    }
}

export function setTopScores(records: ScoreRecord[]): ScoreRecord[] {
    const next = sortAndCap(records)

    try {
        localStorage.setItem(SCORE_HUD.STORAGE_KEY, JSON.stringify(next))
    } catch {
        // private mode or quota — still return the in-memory list
    }

    return next
}

export function saveScore(score: number, username: string): ScoreRecord[] {
    const nextScore = toScore(score)
    const nextUsername = normalizeUsername(username) ?? "player"
    const current = getTopScores()

    if (nextScore === null)
        return current

    return setTopScores([
        ...current,
        {
            username: nextUsername,
            score: nextScore,
        },
    ])
}
