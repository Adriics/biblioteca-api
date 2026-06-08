import { DomainError } from "@Shared/domain/Errors/DomainError"
import { Id } from "./Id"

export class BookAlreadyExistsById extends DomainError {
    protected code = 'book-already-exists-by-id'
    protected message

    constructor(id: Id) {
        super()
        this.message = `A book with id ${id} already exists`
    }
}