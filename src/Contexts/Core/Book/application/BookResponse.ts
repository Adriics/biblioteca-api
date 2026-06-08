import { QueryResponse } from '@Shared/domain/QueryBus/QueryResponse'
import { Book } from '../domain/Book'

export type BookResponseBody = {
    readonly id: string
    readonly author: string,
    readonly title: string,
    readonly publicationYear: string,
    readonly genre: string,
    readonly isbn: string
    readonly createdAt: string
}

export class BookResponse implements QueryResponse<BookResponseBody> {
    response: BookResponseBody

    constructor(book: Book) {
        this.response = {
            id: book.id.valueOf(),
            author: book.author.valueOf(),
            title: book.title.valueOf(),
            publicationYear: book.publicationYear.valueOf(),
            genre: book.genre.valueOf(),
            isbn: book.isbn.valueOf(),
            createdAt: book.createdAt.toString()
        }
    }
}
