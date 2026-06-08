
import { TypeOrmRepository } from '@Shared/infrastructure/persistence/typeorm/TypeOrmRepository'
import { EntitySchema, Equal } from 'typeorm'
import { BookSchema } from './entity/BookSchema'
import { Nullable } from '@Shared/domain/Nullable'
import { Criteria } from '@Shared/domain/Criteria/Criteria'
import { Book } from '@Core/Book/domain/Book'
import { BookRepository } from '@Core/Book/domain/BookRepository'
import { Id } from '@Core/Book/domain/ValueObjects/Id'

export class TypeOrmBookRepository extends TypeOrmRepository<Book> implements BookRepository {
    protected get entitySchema(): EntitySchema {
        return BookSchema
    }

    async find(id: Id): Promise<Nullable<Book>> {
        return await (await this.repository()).findOneBy({ id: Equal(id) })
    }

    async findByGenre(genre: string): Promise<Nullable<Book>> {
        return await (await this.repository()).findOneBy({ genre: Equal(genre) })
    }

    async search(criteria: Criteria): Promise<Book[]> {
        return (await this.criteriaToQueryBuilder(criteria)).getMany()
    }

    async persist(book: Book): Promise<void> {
        await (await this.repository()).save(book)
    }

    async remove(book: Book): Promise<void> {
        const repository = await this.repository()
        await repository.remove(book as any)
    }

    async searchWithCount(criteria: Criteria): Promise<[Book[], number]> {
        const qb = await this.criteriaToQueryBuilder(criteria)
        const [books, total] = await qb.getManyAndCount()
        return [books, total]
    }
}
