import express from "express"

const PORT = 3000
const app = express()

app.get("/health", (_req, res): void => {
    res.status(200).json({ ok: true })
})

app.listen(PORT, (): void => {
    console.log(`@iron-man/api listening on http://localhost:${PORT}`)
})
