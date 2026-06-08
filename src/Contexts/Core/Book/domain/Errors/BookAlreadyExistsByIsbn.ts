import { DomainError } from "@Shared/domain/Errors/DomainError"
import { Isbn } from "../ValueObjects/Isbn"

export class BookAlreadyExistsByIsbn extends DomainError {
    protected code = 'book-already-exists'
    protected message

    constructor(isbn: Isbn) {
        super()
        this.message = `A book with ISBN ${isbn} already exists`
    }
}