import { UpdateBookCommand } from "@Core/Book/application/Update/UpdateBookCommand";
import { BookNotFound } from "@Core/Book/domain/Errors/BookNotFound";
import { CommandBus } from "@Shared/domain/CommandBus/CommandBus";
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode";
import { Request, Response } from "express";


export class BookUpdateController implements BookUpdateController {
    constructor(private readonly commandBus: CommandBus) { }

    async run(req: Request, res: Response): Promise<Response> {

        try {
            if (!req.headers.authorization) return res.status(401).send("Unauthorized")

            const id = req.params.id

            if (!id) return res.status(400).json({ message: 'Book Id is required' })


            const command = new UpdateBookCommand(
                id,
                req.body.author,
                req.body.title,
                req.body.publicationYear,
                req.body.genre,
                req.body.isbn
            )

            await this.commandBus.dispatch(command)

            return res.status(200).json({
                message: "Book updated!",
                data: {
                    book: {
                        id,
                        author: req.body.author,
                        title: req.body.title,
                        publicationYear: req.body.publicationYear,
                        genre: req.body.genre,
                        isbn: req.body.isbn
                    }
                }
            })
        } catch (e) {
            if (e instanceof CannotDecode)
                return res.status(401).json({ message: e.getMessage() })

            if (e instanceof BookNotFound)
                return res.status(404).json({ message: 'Book not found' })

            if (e instanceof Error)
                return res.status(400).json({ message: e.message })

            console.error('BookPutController error:', e)
            return res.status(500).json({ message: 'Internal server error' })
        }
    }
}