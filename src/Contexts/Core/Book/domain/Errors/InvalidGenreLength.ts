import { DomainError } from "@Shared/domain/Errors/DomainError";


export class InvalidGenreLength extends DomainError {
    protected code = 'invalid-genre-length'
    protected message

    constructor(value: string) {
        super()
        this.message = `A book with genre ${value} isn't valid - it must have at least 3 letters`
    }
}