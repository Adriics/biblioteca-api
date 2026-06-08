import { DomainError } from '@Shared/domain/Errors/DomainError'

export class InvalidAuthorLength extends DomainError {
    protected code = 'invalid-author-length'
    protected message

    constructor(value: string) {
        super()
        this.message = `A book with author ${value} isn't valid - it must have at least 3 characters`
    }
}
