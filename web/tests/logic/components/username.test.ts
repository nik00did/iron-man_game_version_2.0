import { USERNAME } from "@src/constants.ts"
import {
    getUsername,
    normalizeUsername,
    setUsername,
    usernameErrorMessage,
} from "@src/logic/components/username.ts"

type StorageMock = {
    getItem: jest.Mock
    setItem: jest.Mock
}

describe("username", () => {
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

    it("normalizes valid usernames", () => {
        expect(normalizeUsername("  nik_01  ")).toBe("nik_01")
    })

    it("rejects invalid usernames", () => {
        expect(normalizeUsername("ab")).toBeNull()
        expect(normalizeUsername("bad name")).toBeNull()
        expect(normalizeUsername("")).toBeNull()
    })

    it("reads and writes username in localStorage", () => {
        storage.getItem.mockReturnValue("nik_01")

        expect(getUsername()).toBe("nik_01")
        expect(storage.getItem).toHaveBeenCalledWith(USERNAME.STORAGE_KEY)

        expect(setUsername("bob_2")).toBe("bob_2")
        expect(storage.setItem).toHaveBeenCalledWith(
            USERNAME.STORAGE_KEY,
            "bob_2",
        )
    })

    it("returns helpful validation messages", () => {
        expect(usernameErrorMessage("")).toBe("Enter a username")
        expect(usernameErrorMessage("ab")).toMatch(/At least/)
        expect(usernameErrorMessage("bad name")).toMatch(/letters/)
    })
})
