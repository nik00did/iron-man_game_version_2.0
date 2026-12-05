import { USERNAME } from "../../constants.ts"
import { setUsername, usernameErrorMessage } from "./username.ts"

export type UsernameModalHandlers = {
    onSaved: (username: string) => void
}

export class UsernameModal {
    root: HTMLDivElement
    form: HTMLFormElement
    input: HTMLInputElement
    error: HTMLParagraphElement
    handlers: UsernameModalHandlers

    constructor(parent: HTMLElement, handlers: UsernameModalHandlers) {
        this.handlers = handlers
        this.root = document.createElement("div")
        this.root.className = "username-modal"
        this.root.hidden = true

        this.form = document.createElement("form")
        this.form.className = "username-modal__panel"
        this.form.setAttribute("autocomplete", "off")

        const title = document.createElement("h2")
        title.className = "username-modal__title"
        title.textContent = "Choose a callsign"

        const hint = document.createElement("p")
        hint.className = "username-modal__hint"
        hint.textContent = `${USERNAME.MIN_LENGTH}–${USERNAME.MAX_LENGTH} chars: letters, numbers, _`

        this.input = document.createElement("input")
        this.input.className = "username-modal__input"
        this.input.type = "text"
        this.input.name = "username"
        this.input.maxLength = USERNAME.MAX_LENGTH
        this.input.placeholder = "e.g. iron_nik"
        this.input.setAttribute("aria-label", "Username")

        this.error = document.createElement("p")
        this.error.className = "username-modal__error"
        this.error.hidden = true

        const submit = document.createElement("button")
        submit.className = "username-modal__submit"
        submit.type = "submit"
        submit.textContent = "Continue"

        this.form.appendChild(title)
        this.form.appendChild(hint)
        this.form.appendChild(this.input)
        this.form.appendChild(this.error)
        this.form.appendChild(submit)
        this.root.appendChild(this.form)
        parent.appendChild(this.root)

        this.form.addEventListener("submit", (event: SubmitEvent): void => {
            event.preventDefault()
            this.submit()
        })
    }

    get open(): boolean {
        return !this.root.hidden
    }

    show(): void {
        this.root.hidden = false
        this.clearError()
        this.input.value = ""
        queueMicrotask((): void => this.input.focus())
    }

    hide(): void {
        this.root.hidden = true
        this.clearError()
    }

    submit(): void {
        const value = this.input.value
        const message = usernameErrorMessage(value)

        if (message) {
            this.showError(message)

            return
        }

        const username = setUsername(value)

        if (!username) {
            this.showError("Could not save username")

            return
        }

        this.hide()
        this.handlers.onSaved(username)
    }

    showError(message: string): void {
        this.error.textContent = message
        this.error.hidden = false
    }

    clearError(): void {
        this.error.textContent = ""
        this.error.hidden = true
    }
}
