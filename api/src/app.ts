import cors from "cors"
import express from "express"
import {
    listTopScores,
    normalizeUsername,
    saveScore,
    toScore,
} from "./scores.js"

const WEB_DEV_ORIGIN = "http://localhost:5173"

export function createApp(): express.Express {
    const app = express()

    app.use(
        cors({
            origin: WEB_DEV_ORIGIN,
        }),
    )
    app.use(express.json())

    app.get("/health", (_req, res): void => {
        res.status(200).json({ ok: true })
    })

    app.get("/scores", (_req, res): void => {
        res.status(200).json({ scores: listTopScores() })
    })

    app.post("/scores", (req, res): void => {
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

        const saved = saveScore(score, username)

        if (!saved) {
            res.status(400).json({
                ok: false,
                error: "could not save score",
            })

            return
        }

        res.status(201).json({
            ok: true,
            saved,
            scores: listTopScores(),
        })
    })

    return app
}
