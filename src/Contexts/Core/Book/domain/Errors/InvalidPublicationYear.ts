import { DomainError } from "@Shared/domain/Errors/DomainError";

export class InvalidPublicationYear extends DomainError {
    protected code = 'invalid-publication-year'
    protected message

    constructor(value: number) {
        super()
        this.message = `A book with publication year ${value} isn't valid - it must be between 1000 and ${new Date().getFullYear()}`
    }
}