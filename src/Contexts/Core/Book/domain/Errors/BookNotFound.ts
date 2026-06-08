import { DomainError } from '@Shared/domain/Errors/DomainError'
import { Id } from '../ValueObjects/Id'

export class BookNotFound extends DomainError {
    protected code = 'book-not-found'
    protected message

    constructor(id: Id) {
        super()
        this.message = `A book with id ${id} wasn't found`
    }
}
