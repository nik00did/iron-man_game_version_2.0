import { SCORE_HUD } from "@src/constants.ts"
import { getTopScores, saveScore } from "@src/logic/components/scoreHud"

type StorageMock = {
    getItem: jest.Mock
    setItem: jest.Mock
}

describe("records", () => {
    let storage: StorageMock

    beforeEach(() => {
        storage = {
            getItem: jest.fn(),
            setItem: jest.fn(),
        }
        Object.defineProperty(globalThis, "localStorage", {
            configurable: true,
            value: storage,
        })
    })

    afterEach(() => {
        Reflect.deleteProperty(globalThis, "localStorage")
    })

    describe("getTopScores", () => {
        it("returns an empty list when nothing is stored", () => {
            storage.getItem.mockReturnValue(null)

            const result = getTopScores()

            expect(storage.getItem).toHaveBeenCalledWith(SCORE_HUD.STORAGE_KEY)
            expect(result).toEqual([])
        })

        it("returns an empty list when stored value is empty", () => {
            storage.getItem.mockReturnValue("")

            const result = getTopScores()

            expect(result).toEqual([])
        })

        it("returns an empty list when JSON is invalid", () => {
            storage.getItem.mockReturnValue("{not-json")

            const result = getTopScores()

            expect(result).toEqual([])
        })

        it("returns an empty list when stored JSON is not an array", () => {
            storage.getItem.mockReturnValue(JSON.stringify({ score: 1 }))

            const result = getTopScores()

            expect(result).toEqual([])
        })

        it("migrates legacy numeric scores and caps at max records", () => {
            storage.getItem.mockReturnValue(
                JSON.stringify([1, "x", 2, null, 3, 4]),
            )

            const result = getTopScores()

            expect(result).toEqual([
                { username: "player", score: 4 },
                { username: "player", score: 3 },
                { username: "player", score: 2 },
            ])
        })

        it("reads username records and floors scores", () => {
            storage.getItem.mockReturnValue(
                JSON.stringify([
                    { username: "nik", score: 12.5 },
                    { username: "bob", score: 8.9 },
                ]),
            )

            const result = getTopScores()

            expect(result).toEqual([
                { username: "nik", score: 12 },
                { username: "bob", score: 8 },
            ])
        })
    })

    describe("saveScore", () => {
        it("appends, sorts descending, persists, and returns the top scores", () => {
            storage.getItem.mockReturnValue(
                JSON.stringify([
                    { username: "ace", score: 10 },
                    { username: "bob", score: 5 },
                ]),
            )

            const result = saveScore(8, "nik")

            expect(result).toEqual([
                { username: "ace", score: 10 },
                { username: "nik", score: 8 },
                { username: "bob", score: 5 },
            ])
            expect(storage.setItem).toHaveBeenCalledWith(
                SCORE_HUD.STORAGE_KEY,
                JSON.stringify([
                    { username: "ace", score: 10 },
                    { username: "nik", score: 8 },
                    { username: "bob", score: 5 },
                ]),
            )
        })

        it("keeps only the top max records", () => {
            storage.getItem.mockReturnValue(
                JSON.stringify([
                    { username: "ace", score: 10 },
                    { username: "bob", score: 9 },
                    { username: "cam", score: 8 },
                ]),
            )

            const result = saveScore(7, "nik")

            expect(result).toEqual([
                { username: "ace", score: 10 },
                { username: "bob", score: 9 },
                { username: "cam", score: 8 },
            ])
        })

        it("allows duplicate scores", () => {
            storage.getItem.mockReturnValue(
                JSON.stringify([{ username: "ace", score: 8 }]),
            )

            const result = saveScore(8, "nik")

            expect(result).toEqual([
                { username: "ace", score: 8 },
                { username: "nik", score: 8 },
            ])
        })

        it("still returns the list when setItem throws", () => {
            storage.getItem.mockReturnValue(
                JSON.stringify([{ username: "ace", score: 10 }]),
            )
            storage.setItem.mockImplementation((): never => {
                throw new Error("quota")
            })

            const result = saveScore(4, "nik")

            expect(result).toEqual([
                { username: "ace", score: 10 },
                { username: "nik", score: 4 },
            ])
        })

        it("does not keep a non-finite score", () => {
            storage.getItem.mockReturnValue(
                JSON.stringify([{ username: "ace", score: 10 }]),
            )

            const result = saveScore(Number.NaN, "nik")

            expect(result).toEqual([{ username: "ace", score: 10 }])
        })

        it("floors a fractional score before persisting", () => {
            storage.getItem.mockReturnValue(
                JSON.stringify([{ username: "ace", score: 10 }]),
            )

            const result = saveScore(8.7, "nik")

            expect(result).toEqual([
                { username: "ace", score: 10 },
                { username: "nik", score: 8 },
            ])
        })
    })
})
