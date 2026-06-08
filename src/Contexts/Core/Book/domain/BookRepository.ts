import { Nullable } from '@Shared/domain/Nullable'
import { Book } from './Book'
import { Criteria } from '@Shared/domain/Criteria/Criteria'
import { Id } from './ValueObjects/Id'

export interface BookRepository {
    find(id: Id): Promise<Nullable<Book>>
    search(criteria: Criteria): Promise<Array<Book>>
    persist(book: Book): Promise<void>
    remove(book: Book): Promise<void>
    searchWithCount(criteria: Criteria): Promise<[Book[], number]>
}
