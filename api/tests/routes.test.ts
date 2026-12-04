import request from "supertest"
import { createApp } from "../src/app.js"
import { resetScores } from "../src/scores.js"

describe("api routes", (): void => {
    const app = createApp()

    beforeEach((): void => {
        resetScores()
    })

    it("responds with health payload", async (): Promise<void> => {
        const response = await request(app).get("/health")

        expect(response.status).toBe(200)
        expect(response.body).toEqual({ ok: true })
    })

    it("returns empty scores initially", async (): Promise<void> => {
        const response = await request(app).get("/scores")

        expect(response.status).toBe(200)
        expect(response.body).toEqual({ scores: [] })
    })

    it("creates score and returns top list", async (): Promise<void> => {
        const response = await request(app)
            .post("/scores")
            .send({ score: 42.8 })

        expect(response.status).toBe(201)
        expect(response.body.ok).toBe(true)
        expect(response.body.saved.score).toBe(42)
        expect(response.body.scores).toHaveLength(1)
        expect(response.body.scores[0].score).toBe(42)
    })

    it("rejects invalid score payload", async (): Promise<void> => {
        const response = await request(app)
            .post("/scores")
            .send({ score: "bad" })

        expect(response.status).toBe(400)
        expect(response.body).toEqual({
            ok: false,
            error: "score must be a finite number",
        })
    })

    it("keeps top 3 scores sorted desc", async (): Promise<void> => {
        const values = [10, 80, 40, 100, 5]

        for (const score of values)
            await request(app).post("/scores").send({ score })

        const response = await request(app).get("/scores")
        const scores = response.body.scores.map(
            (item: { score: number }): number => item.score,
        )

        expect(scores).toEqual([100, 80, 40])
    })

    it("sends CORS header for local web origin", async (): Promise<void> => {
        const response = await request(app)
            .get("/scores")
            .set("Origin", "http://localhost:5173")

        expect(response.headers["access-control-allow-origin"]).toBe(
            "http://localhost:5173",
        )
    })
})
