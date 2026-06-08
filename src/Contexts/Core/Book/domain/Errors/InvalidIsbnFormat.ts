import { DomainError } from "@Shared/domain/Errors/DomainError";

export class InvalidIsbnFormat extends DomainError {
    protected code = 'invalid-isbn-format'
    protected message

    constructor(value: string) {
        super()
        this.message = `A book with ISBN ${value} isn't valid - it must have a valid format`
    }
}