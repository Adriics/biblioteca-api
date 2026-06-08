import { QueryHandler } from '@Shared/domain/QueryBus/QueryHandler'
import { FindBooksByCriteriaQuery } from './FindBooksByCriteriaQuery'
import { FinderByCriteria } from './FinderByCriteria'
import { Query } from '@Shared/domain/QueryBus/Query'
import { CriteriaHandler } from '@Shared/domain/Criteria/CriteriaHandler'
import { BookCollectionResponse } from '../BookCollectionResponse'

export class FindBooksByCriteriaQueryHandler extends CriteriaHandler implements QueryHandler<FindBooksByCriteriaQuery, BookCollectionResponse> {
    constructor(private readonly finder: FinderByCriteria) {
        super()
    }

    subscribedTo(): Query {
        return FindBooksByCriteriaQuery
    }

    async handle(data: FindBooksByCriteriaQuery): Promise<BookCollectionResponse> {
        const criteria = this.buildCriteria(data)
        const [books, total] = await this.finder.find(criteria)
        return new BookCollectionResponse(books, total, data.limit ?? 15, data.offset ?? 0)
    }
}