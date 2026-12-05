import request from "supertest"
import { createApp } from "../src/app.js"

describe("api routes", (): void => {
    const app = createApp()

    it("responds with health payload including db status", async (): Promise<void> => {
        const response = await request(app).get("/health")

        expect(response.status).toBe(200)
        expect(response.body).toEqual({ ok: true, db: "up" })
    })

    it("returns empty scores initially", async (): Promise<void> => {
        const response = await request(app).get("/scores")

        expect(response.status).toBe(200)
        expect(response.body).toEqual({ scores: [] })
    })

    it("creates score with username and returns top list", async (): Promise<void> => {
        const response = await request(app)
            .post("/scores")
            .send({ score: 42.8, username: "nik_01" })

        expect(response.status).toBe(201)
        expect(response.body.ok).toBe(true)
        expect(response.body.saved).toMatchObject({
            score: 42,
            username: "nik_01",
        })
        expect(response.body.scores).toHaveLength(1)
        expect(response.body.scores[0]).toMatchObject({
            score: 42,
            username: "nik_01",
        })
    })

    it("rejects invalid score payload", async (): Promise<void> => {
        const response = await request(app)
            .post("/scores")
            .send({ score: "bad", username: "nik" })

        expect(response.status).toBe(400)
        expect(response.body).toEqual({
            ok: false,
            error: "score must be a finite number",
        })
    })

    it("rejects missing username", async (): Promise<void> => {
        const response = await request(app)
            .post("/scores")
            .send({ score: 10 })

        expect(response.status).toBe(400)
        expect(response.body.ok).toBe(false)
        expect(response.body.error).toMatch(/username/i)
    })

    it("rejects invalid username", async (): Promise<void> => {
        const response = await request(app)
            .post("/scores")
            .send({ score: 10, username: "ab" })

        expect(response.status).toBe(400)
        expect(response.body.ok).toBe(false)
        expect(response.body.error).toMatch(/username/i)
    })

    it("keeps top 3 scores sorted desc and persists beyond top window", async (): Promise<void> => {
        const values = [
            { score: 10, username: "ace" },
            { score: 80, username: "bob" },
            { score: 40, username: "cam" },
            { score: 100, username: "dan" },
            { score: 5, username: "eve" },
        ]

        for (const payload of values)
            await request(app).post("/scores").send(payload)

        const response = await request(app).get("/scores")
        const scores = response.body.scores.map(
            (item: { score: number; username: string }): {
                score: number
                username: string
            } => ({
                score: item.score,
                username: item.username,
            }),
        )

        expect(scores).toEqual([
            { score: 100, username: "dan" },
            { score: 80, username: "bob" },
            { score: 40, username: "cam" },
        ])
    })

    it("sends CORS header for local Vite origins", async (): Promise<void> => {
        const localhost = await request(app)
            .get("/scores")
            .set("Origin", "http://localhost:5173")

        expect(localhost.headers["access-control-allow-origin"]).toBe(
            "http://localhost:5173",
        )

        const bumpedPort = await request(app)
            .get("/scores")
            .set("Origin", "http://localhost:5174")

        expect(bumpedPort.headers["access-control-allow-origin"]).toBe(
            "http://localhost:5174",
        )

        const loopback = await request(app)
            .get("/scores")
            .set("Origin", "http://127.0.0.1:5173")

        expect(loopback.headers["access-control-allow-origin"]).toBe(
            "http://127.0.0.1:5173",
        )
    })
})
