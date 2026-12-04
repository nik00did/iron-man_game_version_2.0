import { createApp } from "./app.js"

const PORT = 3000
const app = createApp()

app.listen(PORT, (): void => {
    console.log(`@iron-man/api listening on http://localhost:${PORT}`)
})
