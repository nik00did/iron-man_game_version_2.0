import { afterAll, afterEach, beforeAll, jest } from "@jest/globals"
import { MongoMemoryServer } from "mongodb-memory-server"
import { connectDb, disconnectDb } from "../src/db/connect.js"
import { resetScores } from "../src/scores.js"

jest.setTimeout(60_000)

let mongod: MongoMemoryServer

beforeAll(async (): Promise<void> => {
    mongod = await MongoMemoryServer.create()
    await connectDb(mongod.getUri())
})

afterEach(async (): Promise<void> => {
    await resetScores()
})

afterAll(async (): Promise<void> => {
    await disconnectDb()
    await mongod.stop()
})
