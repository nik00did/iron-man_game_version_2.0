const MAX_RECORDS = 3

export type ScoreRecord = {
    score: number
    createdAt: string
}

const scores: ScoreRecord[] = []

function toScore(value: unknown): number | null {
    if (typeof value !== "number" || !Number.isFinite(value))
        return null

    return Math.floor(value)
}

export function listTopScores(): ScoreRecord[] {
    return [...scores]
}

export function saveScore(value: unknown): ScoreRecord | null {
    const score = toScore(value)

    if (score === null)
        return null

    const record: ScoreRecord = {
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
