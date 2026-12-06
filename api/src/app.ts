import cors from "cors"
import express from "express"
import { isAllowedOrigin } from "./cors.js"
import { isDbConnected } from "./db/connect.js"
import {
    listTopScores,
    normalizeUsername,
    saveScore,
    toScore,
} from "./scores.js"

export function createApp(): express.Express {
    const app = express()

    app.use(
        cors({
            origin(
                origin: string | undefined,
                callback: (error: Error | null, allow?: boolean) => void,
            ): void {
                callback(null, isAllowedOrigin(origin))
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
