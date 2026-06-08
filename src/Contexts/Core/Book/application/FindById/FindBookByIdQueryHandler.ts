import { QueryHandler } from '@Shared/domain/QueryBus/QueryHandler'
import { FinderById } from './FinderById'
import { Query } from '@Shared/domain/QueryBus/Query'
import { Id } from '@Core/Book/domain/ValueObjects/Id'
import { BookResponse } from '../BookResponse'
import { FindBookByIdQuery } from './FindBookByIdQuery'

export class FindBookByIdQueryHandler implements QueryHandler<FindBookByIdQuery, BookResponse> {
    constructor(private readonly finder: FinderById) { }

    subscribedTo(): Query {
        return FindBookByIdQuery
    }

    async handle(data: FindBookByIdQuery): Promise<BookResponse> {
        return new BookResponse(
            await this.finder.find(
                new Id(data.id)
            )
        )
    }
}
