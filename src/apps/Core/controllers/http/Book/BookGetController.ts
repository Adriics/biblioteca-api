

import { Request, Response } from 'express'
import { Controller } from '../../@types/Controller'
import { QueryBus } from '@Shared/domain/QueryBus/QueryBus'
import { CannotDecode } from '@Shared/domain/TokenDecoder/Errors/CannotDecode'
import { FindBookByIdQuery } from '@Core/Book/application/FindById/FindBookByIdQuery'
import { BookResponse } from '@Core/Book/application/BookResponse'
import { BookNotFound } from '@Core/Book/domain/Errors/BookNotFound'

export class BookGetController implements Controller {
    constructor(private readonly queryBus: QueryBus) { }

    async run(req: Request, res: Response): Promise<Response> {
        try {
            const query = new FindBookByIdQuery(req.params.id)

            const user = (await this.queryBus.ask<BookResponse>(query)).response

            return res.status(200).json(user)
        } catch (e) {
            if (e instanceof CannotDecode) return res.status(401).send(e.getMessage())
            if (e instanceof BookNotFound) return res.status(404).json({ message: e.getMessage() })

            console.log(e)
            return res.status(500).send()
        }
    }
}
