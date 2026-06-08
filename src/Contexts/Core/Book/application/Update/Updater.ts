import { BookRepository } from "@Core/Book/domain/BookRepository";
import { BookNotFound } from "@Core/Book/domain/Errors/BookNotFound";
import { Author } from "@Core/Book/domain/ValueObjects/Author";
import { Genre } from "@Core/Book/domain/ValueObjects/Genre";
import { Id } from "@Core/Book/domain/ValueObjects/Id";
import { Isbn } from "@Core/Book/domain/ValueObjects/Isbn";
import { PublicationYear } from "@Core/Book/domain/ValueObjects/PublicationYear";
import { Title } from "@Core/Book/domain/ValueObjects/Title";


export class Updater {
    constructor(private readonly repository: BookRepository) { }

    async run(id: Id, author: Author, title: Title, publicationYear: PublicationYear, genre: Genre, isbn: Isbn): Promise<void> {
        const book = await this.repository.find(id)

        if (!book) throw new BookNotFound(id)

        const updatedBook = book.update(author, title, publicationYear, genre, isbn)

        await this.repository.persist(updatedBook)
    }
}