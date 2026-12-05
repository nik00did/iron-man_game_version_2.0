import cors from "cors"
import express from "express"
import { isDbConnected } from "./db/connect.js"
import {
    listTopScores,
    normalizeUsername,
    saveScore,
    toScore,
} from "./scores.js"

function isLocalWebOrigin(origin: string | undefined): boolean {
    if (!origin)
        return false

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

export function createApp(): express.Express {
    const app = express()

    app.use(
        cors({
            origin(
                origin: string | undefined,
                callback: (error: Error | null, allow?: boolean) => void,
            ): void {
                callback(null, isLocalWebOrigin(origin) || !origin)
            },
        }),
    )
    app.use(express.json())

    app.get("/health", (_req, res): void => {
        res.status(200).json({
            ok: true,
            db: isDbConnected() ? "up" : "down",
        })
    })

    app.get("/scores", async (_req, res): Promise<void> => {
        const scores = await listTopScores()

        res.status(200).json({ scores })
    })

    app.post("/scores", async (req, res): Promise<void> => {
        const username = normalizeUsername(req.body?.username)
        const score = toScore(req.body?.score)

        if (!username) {
            res.status(400).json({
                ok: false,
                error: "username must be 3-16 chars: letters, numbers, underscore",
            })

            return
        }

        if (score === null) {
            res.status(400).json({
                ok: false,
                error: "score must be a finite number",
            })

            return
        }

        const saved = await saveScore(score, username)

        if (!saved) {
            res.status(400).json({
                ok: false,
                error: "could not save score",
            })

            return
        }

        const scores = await listTopScores()

        res.status(201).json({
            ok: true,
            saved,
            scores,
        })
    })

    return app
}
