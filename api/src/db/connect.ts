import mongoose from "mongoose"

export async function connectDb(uri: string): Promise<void> {
    if (!uri.trim())
        throw new Error("MONGODB_URI is empty")

    await mongoose.connect(uri)
}

export async function disconnectDb(): Promise<void> {
    if (mongoose.connection.readyState !== 0)
        await mongoose.disconnect()
}

export function isDbConnected(): boolean {
    return mongoose.connection.readyState === 1
}
