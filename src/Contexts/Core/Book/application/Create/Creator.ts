import { Id } from '@Core/Book/domain/ValueObjects/Id'
import { Criteria } from '@Shared/domain/Criteria/Criteria'
import { Filter } from '@Shared/domain/Criteria/Filter'
import { Filters } from '@Shared/domain/Criteria/Filters'
import { BookRepository } from '@Core/Book/domain/BookRepository'
import { Title } from '@Core/Book/domain/ValueObjects/Title'
import { PublicationYear } from '@Core/Book/domain/ValueObjects/PublicationYear'
import { Author } from '@Core/Book/domain/ValueObjects/Author'
import { Genre } from '@Core/Book/domain/ValueObjects/Genre'
import { Isbn } from '@Core/Book/domain/ValueObjects/Isbn'
import { BookAlreadyExistsById } from '@Core/Book/domain/ValueObjects/BookAlreadyExistsById'
import { Book } from '@Core/Book/domain/Book'
import { BookAlreadyExistsByIsbn } from '@Core/Book/domain/Errors/BookAlreadyExistsByIsbn'

export class Creator {
  constructor(private readonly repository: BookRepository) { }
  async run(id: Id, title: Title, author: Author, publicationYear: PublicationYear, genre: Genre, isbn: Isbn) {
    await this.checkIfBookExists(id, isbn)


    const book = Book.create(id, title, author, publicationYear, genre, isbn)

    await this.repository.persist(book)
  }

  private async checkIfBookExists(id: Id, isbn: Isbn) {
    const existingBookById = await this.repository.find(id)

    if (existingBookById) throw new BookAlreadyExistsById(existingBookById.id)

    const existingBookByIsbn = (await this.repository.search(
      new Criteria(
        new Filters(
          [
            Filter.simple('isbn', '=', isbn.valueOf())
          ]
        )
      )
    )).pop()

    if (existingBookByIsbn) throw new BookAlreadyExistsByIsbn(existingBookByIsbn.isbn)
  }
}
