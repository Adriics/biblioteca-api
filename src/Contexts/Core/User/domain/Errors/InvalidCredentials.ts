export class InvalidCredentials extends Error {
    constructor(email: string) {
        super(`Invalid credentials for email: ${email}`)
        this.name = 'InvalidCredentials'
    }

    getMessage(): string {
        return this.message
    }
}