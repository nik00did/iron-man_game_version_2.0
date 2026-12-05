export const USERNAME_RULES = {
    MIN_LENGTH: 3,
    MAX_LENGTH: 16,
    PATTERN: /^[a-zA-Z0-9_]+$/,
} as const

const MAX_RECORDS = 3

export type ScoreRecord = {
    username: string
    score: number
    createdAt: string
}

const scores: ScoreRecord[] = []

export function toScore(value: unknown): number | null {
    if (typeof value !== "number" || !Number.isFinite(value))
        return null

    return Math.floor(value)
}

export function normalizeUsername(value: unknown): string | null {
    if (typeof value !== "string")
        return null

    const username = value.trim()

    if (
        username.length < USERNAME_RULES.MIN_LENGTH ||
        username.length > USERNAME_RULES.MAX_LENGTH
    )
        return null

    if (!USERNAME_RULES.PATTERN.test(username))
        return null

    return username
}

export function listTopScores(): ScoreRecord[] {
    return [...scores]
}

export function saveScore(
    scoreValue: unknown,
    usernameValue: unknown,
): ScoreRecord | null {
    const score = toScore(scoreValue)
    const username = normalizeUsername(usernameValue)

    if (score === null || username === null)
        return null

    const record: ScoreRecord = {
        username,
        score,
        createdAt: new Date().toISOString(),
    }

    scores.push(record)
    scores.sort((a, b): number => b.score - a.score)

    if (scores.length > MAX_RECORDS)
        scores.length = MAX_RECORDS

    return record
}

export function resetScores(): void {
    scores.length = 0
}
