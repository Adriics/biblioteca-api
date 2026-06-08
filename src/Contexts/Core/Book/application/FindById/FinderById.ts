import { Book } from "@Core/Book/domain/Book"
import { BookRepository } from "@Core/Book/domain/BookRepository"
import { BookNotFound } from "@Core/Book/domain/Errors/BookNotFound"
import { Id } from "@Core/User/domain/ValueObjects/Id"


export class FinderById {
    constructor(private readonly repository: BookRepository) { }

    async find(id: Id): Promise<Book> {
        const book = await this.repository.find(id)

        if (!book) throw new BookNotFound(id)

        return book
    }
}
