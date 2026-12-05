import mongoose from "mongoose"

export type ScoreDocument = {
    username: string
    score: number
    createdAt: Date
}

const scoreSchema = new mongoose.Schema<ScoreDocument>(
    {
        username: { type: String, required: true, trim: true },
        score: { type: Number, required: true },
        createdAt: { type: Date, default: Date.now },
    },
    {
        versionKey: false,
    },
)

scoreSchema.index({ score: -1 })

export const ScoreModel =
    mongoose.models.Score ??
    mongoose.model<ScoreDocument>("Score", scoreSchema)
