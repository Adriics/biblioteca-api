import { Id } from '@Core/User/domain/ValueObjects/Id'
import { ValueObjectTransformer } from '@Shared/domain/ValueObjects/ValueObjectTransformer'
import { EntitySchema } from 'typeorm'
import { Book } from '@Core/Book/domain/Book'
import { Isbn } from '@Core/Book/domain/ValueObjects/Isbn'
import { CreatedAt } from '@Core/User/domain/ValueObjects/CreatedAt'
import { UpdatedAt } from '@Core/User/domain/ValueObjects/UpdatedAt'
import { Title } from '@Core/Book/domain/ValueObjects/Title'
import { Author } from '@Core/Book/domain/ValueObjects/Author'
import { PublicationYear } from '@Core/Book/domain/ValueObjects/PublicationYear'
import { Genre } from '@Core/Book/domain/ValueObjects/Genre'

export const BookSchema = new EntitySchema<Book>({
    name: 'Book',
    target: Book,
    tableName: 'books',
    columns: {
        id: {
            type: String,
            primary: true,
            transformer: ValueObjectTransformer(Id)
        },
        title: {
            type: String,
            transformer: ValueObjectTransformer(Title)
        },
        author: {
            type: String,
            transformer: ValueObjectTransformer(Author)
        },
        publicationYear: {
            type: String,
            transformer: ValueObjectTransformer(PublicationYear)
        },
        genre: {
            type: String,
            transformer: ValueObjectTransformer(Genre)
        },
        isbn: {
            type: String,
            transformer: ValueObjectTransformer(Isbn)
        },
        createdAt: {
            type: Date,
            createDate: true,
            transformer: ValueObjectTransformer(CreatedAt)
        },
        updatedAt: {
            type: Date,
            updateDate: true,
            transformer: ValueObjectTransformer(UpdatedAt)
        },
    },
})
