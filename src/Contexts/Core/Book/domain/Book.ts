import { AggregateRoot } from '@Shared/domain/AggregateRoot'
import { Id } from './ValueObjects/Id'
import { Title } from './ValueObjects/Title'
import { Author } from './ValueObjects/Author'
import { PublicationYear } from './ValueObjects/PublicationYear'
import { Genre } from './ValueObjects/Genre'
import { Isbn } from './ValueObjects/Isbn'
import { CreatedAt } from '@Core/User/domain/ValueObjects/CreatedAt'
import { UpdatedAt } from '@Core/User/domain/ValueObjects/UpdatedAt'

export class Book extends AggregateRoot {
    constructor(
        readonly id: Id,
        readonly title: Title,
        readonly author: Author,
        readonly publicationYear: PublicationYear,
        readonly genre: Genre,
        readonly isbn: Isbn,
        readonly createdAt: CreatedAt,
        readonly updatedAt: UpdatedAt,
    ) {
        super()
    }

    static create(
        id: Id,
        title: Title,
        author: Author,
        publicationYear: PublicationYear,
        genre: Genre,
        isbn: Isbn
    ): Book {
        return new Book(
            id,
            title,
            author,
            publicationYear,
            genre,
            isbn,
            new CreatedAt(new Date()),
            new UpdatedAt(new Date()),
        )
    }

    updateTitle(title: Title): Book {
        return new Book(
            this.id,
            this.title,
            this.author,
            this.publicationYear,
            this.genre,
            this.isbn,
            this.createdAt,
            this.updatedAt,
        )
    }

    updateAuthor(author: Author): Book {
        return new Book(
            this.id,
            this.title,
            author,
            this.publicationYear,
            this.genre,
            this.isbn,
            this.createdAt,
            this.updatedAt,
        )
    }

    updatePublicationYear(publicationYear: PublicationYear): Book {
        return new Book(
            this.id,
            this.title,
            this.author,
            publicationYear,
            this.genre,
            this.isbn,
            this.createdAt,
            this.updatedAt,
        )
    }

    updateGenre(genre: Genre): Book {
        return new Book(
            this.id,
            this.title,
            this.author,
            this.publicationYear,
            genre,
            this.isbn,
            this.createdAt,
            this.updatedAt,
        )
    }

    updateIsbn(isbn: Isbn): Book {
        return new Book(
            this.id,
            this.title,
            this.author,
            this.publicationYear,
            this.genre,
            isbn,
            this.createdAt,
            this.updatedAt,
        )
    }

    update(author: Author, title: Title, publicationYear: PublicationYear, genre: Genre, isbn: Isbn): Book {
        return new Book(
            this.id,
            title,
            author,
            publicationYear,
            genre,
            isbn,
            this.createdAt,
            new UpdatedAt(new Date()),
        )
    }


}
