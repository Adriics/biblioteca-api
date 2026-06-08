import { Request, Response } from 'express'
import { Controller } from '../../@types/Controller'
import { QueryBus } from '@Shared/domain/QueryBus/QueryBus'
import { CannotDecode } from '@Shared/domain/TokenDecoder/Errors/CannotDecode'
import { buildCriteriaFromUri } from '@Shared/infrastructure/Criteria/BuildCriteriaFromUri'
import { FindBooksByCriteriaQuery } from '@Core/Book/application/FindByCriteria/FindBooksByCriteriaQuery'
import { BookCollectionResponse } from '@Core/Book/application/BookCollectionResponse'

export class BooksGetController implements Controller {
    constructor(private readonly queryBus: QueryBus) { }

    async run(req: Request, res: Response): Promise<Response> {
        try {
            const criteria = buildCriteriaFromUri(req.query.criteria as string)

            const query = new FindBooksByCriteriaQuery(
                criteria.filters,
                criteria.inFilters,
                criteria.orderBy,
                criteria.orderType,
                criteria.limit,
                criteria.offset
            )

            const books = await this.queryBus.ask<BookCollectionResponse>(query)

            return res.status(200).json(books.response)
        } catch (e) {
            if (e instanceof CannotDecode) return res.status(401).send(e.getMessage())
            return res.status(500).send()
        }
    }
}