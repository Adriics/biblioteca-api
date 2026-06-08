import { BookRepository } from "@Core/Book/domain/BookRepository"
import { BookNotFound } from "@Core/Book/domain/Errors/BookNotFound"
import { Id } from "@Core/Book/domain/ValueObjects/Id"


export class Deleter {
  constructor(private readonly repository: BookRepository) { }

  async run(id: Id) {
    const book = await this.repository.find(id)
    if (!book) throw new BookNotFound(id)
    await this.repository.remove(book)
  }
}