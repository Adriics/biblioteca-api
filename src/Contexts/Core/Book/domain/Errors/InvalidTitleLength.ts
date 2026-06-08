import { DomainError } from '@Shared/domain/Errors/DomainError'

export class InvalidTitleLength extends DomainError {
    protected code = 'invalid-title-length'
    protected message

    constructor(value: string) {
        super()
        this.message = `A book with title ${value} isn't valid - it must have at least 3 letters`
    }
}
