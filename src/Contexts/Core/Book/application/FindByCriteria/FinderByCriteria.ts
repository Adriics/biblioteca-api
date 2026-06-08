import { BookRepository } from '@Core/Book/domain/BookRepository'
import { Criteria } from '@Shared/domain/Criteria/Criteria'
import { Book } from '@Core/Book/domain/Book'

export class FinderByCriteria {
    constructor(private readonly repository: BookRepository) { }

    async find(criteria: Criteria): Promise<[Book[], number]> {
        return this.repository.searchWithCount(criteria)
    }
}