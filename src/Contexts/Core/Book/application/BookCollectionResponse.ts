import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"
import { Book } from "../domain/Book"
import { BookResponseBody } from "./BookResponse"

export type BookCollectionResponseBody = {
    data: BookResponseBody[]
    total: number
    totalPages: number
    page: number
}

export class BookCollectionResponse implements QueryResponse<BookCollectionResponseBody> {
    response: BookCollectionResponseBody

    constructor(books: Book[], total: number, limit: number, offset: number) {
        this.response = {
            data: books.map(book => ({
                id: book.id.valueOf(),
                author: book.author.valueOf(),
                title: book.title.valueOf(),
                publicationYear: book.publicationYear.valueOf(),
                genre: book.genre.valueOf(),
                isbn: book.isbn.valueOf(),
                createdAt: book.createdAt.toString()
            })),
            total,
            totalPages: Math.ceil(total / (limit || 15)),
            page: Math.floor((offset || 0) / (limit || 15)) + 1
        }
    }
}