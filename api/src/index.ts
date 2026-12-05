import "dotenv/config"
import { createApp } from "./app.js"
import { connectDb } from "./db/connect.js"

const PORT = Number(process.env.PORT) || 3000
const mongoUri = process.env.MONGODB_URI

if (!mongoUri) {
    console.error("MONGODB_URI is required. Copy api/.env.example to api/.env")
    process.exit(1)
}

const app = createApp()

try {
    await connectDb(mongoUri)
    console.log("@iron-man/api connected to MongoDB")
} catch (error) {
    console.error("@iron-man/api failed to connect to MongoDB", error)
    process.exit(1)
}

app.listen(PORT, (): void => {
    console.log(`@iron-man/api listening on http://localhost:${PORT}`)
})
