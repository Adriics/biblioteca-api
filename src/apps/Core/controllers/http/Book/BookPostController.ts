import { CommandBus } from '@Shared/domain/CommandBus/CommandBus'
import { Controller } from "../../@types/Controller";
import { Request, Response } from 'express';
import { CreateBookCommand } from '@Core/Book/application/Create/CreateBookCommand';
import { v4 } from 'uuid';


export class BookPostController implements Controller {

    constructor(private readonly commandBus: CommandBus) { }

    async run(req: Request, res: Response): Promise<Response> {
        try {
            if (!req.headers.authorization) {
                return res.status(401).json({ message: 'Unauthorized' })
            }

            console.log('body:', req.body)


            const command = new CreateBookCommand(
                v4(),
                req.body.title,
                req.body.author,
                req.body.publicationYear,
                req.body.genre,
                req.body.isbn
            )

            await this.commandBus.dispatch(command)

            return res.status(201).json()
        } catch (e) {
            if (e instanceof Error) {
                return res.status(400).json({ message: e.message })
            }
            console.error('BookPostController error:', e)
            return res.status(500).json({ message: 'Internal server error' })
        }
    }

}