import { ScoreModel } from "./db/scoreModel.js"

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

function toRecord(doc: {
    username: string
    score: number
    createdAt: Date | string
}): ScoreRecord {
    const createdAt =
        doc.createdAt instanceof Date
            ? doc.createdAt.toISOString()
            : new Date(doc.createdAt).toISOString()

    return {
        username: doc.username,
        score: doc.score,
        createdAt,
    }
}

export async function listTopScores(): Promise<ScoreRecord[]> {
    const docs = await ScoreModel.find()
        .sort({ score: -1, createdAt: -1 })
        .limit(MAX_RECORDS)
        .lean()
        .exec()

    return docs.map((doc) =>
        toRecord({
            username: String(doc.username),
            score: Number(doc.score),
            createdAt: doc.createdAt as Date | string,
        }),
    )
}

export async function saveScore(
    scoreValue: unknown,
    usernameValue: unknown,
): Promise<ScoreRecord | null> {
    const score = toScore(scoreValue)
    const username = normalizeUsername(usernameValue)

    if (score === null || username === null)
        return null

    const doc = await ScoreModel.create({
        username,
        score,
        createdAt: new Date(),
    })

    return toRecord(doc)
}

export async function resetScores(): Promise<void> {
    await ScoreModel.deleteMany({})
}
