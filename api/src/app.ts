import cors from "cors"
import express from "express"
import { listTopScores, saveScore } from "./scores.js"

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
        const score = req.body?.score
        const saved = saveScore(score)

        if (!saved) {
            res.status(400).json({
                ok: false,
                error: "score must be a finite number",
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
