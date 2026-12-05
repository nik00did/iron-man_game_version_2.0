import { spawnSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

function runWorkspace(workspace) {
    const dir = mkdtempSync(join(tmpdir(), `iron-man-${workspace}-`))
    const jsonFile = join(dir, "jest.json")

    console.log(`\n========== ${workspace} tests ==========\n`)

    const result = spawnSync(
        "npm",
        [
            "run",
            "test",
            "-w",
            workspace,
            "--",
            "--json",
            `--outputFile=${jsonFile}`,
        ],
        {
            stdio: "inherit",
            shell: process.platform === "win32",
            env: process.env,
        },
    )

    let numTotalTests = 0
    let numPassedTests = 0
    let numFailedTests = 0

    try {
        const report = JSON.parse(readFileSync(jsonFile, "utf8"))

        numTotalTests = report.numTotalTests ?? 0
        numPassedTests = report.numPassedTests ?? 0
        numFailedTests = report.numFailedTests ?? 0
    } catch {
        // keep zeros if the report is missing; exit status still decides success
    } finally {
        rmSync(dir, { recursive: true, force: true })
    }

    return {
        workspace,
        status: result.status ?? 1,
        numTotalTests,
        numPassedTests,
        numFailedTests,
    }
}

const web = runWorkspace("web")
const api = runWorkspace("api")

const passed = web.numPassedTests + api.numPassedTests
const failed = web.numFailedTests + api.numFailedTests
const total = web.numTotalTests + api.numTotalTests

console.log("\n========== test summary ==========")
console.log(
    `web: ${web.numPassedTests} passed, ${web.numFailedTests} failed, ${web.numTotalTests} total`,
)
console.log(
    `api: ${api.numPassedTests} passed, ${api.numFailedTests} failed, ${api.numTotalTests} total`,
)
console.log(`all: ${passed} passed, ${failed} failed, ${total} total`)
console.log("==================================\n")

process.exit(web.status !== 0 || api.status !== 0 ? 1 : 0)
