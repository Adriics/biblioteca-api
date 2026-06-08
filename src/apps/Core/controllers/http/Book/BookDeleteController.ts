import { CommandBus } from "@Shared/domain/CommandBus/CommandBus";
import { Controller } from "../../@types/Controller";
import { Request, Response } from "express";
import { BookNotFound } from "@Core/Book/domain/Errors/BookNotFound";
import { DeleteBookCommand } from "@Core/Book/application/Delete/DeleteBookCommand";


export class BookDeleteController implements Controller {
    constructor(private readonly commandBus: CommandBus) { }

    async run(req: Request, res: Response): Promise<Response> {

        try {
            const id = req.params.id

            if (!id) {
                return res.status(400).json({ message: "Book ID is required" })
            }

            const command = new DeleteBookCommand(id)

            await this.commandBus.dispatch(command)

            return res.status(200).json({
                message: "Book deleted"
            })


        } catch (error) {
            if (error instanceof BookNotFound) {
                return res.status(404).json({ message: 'Book not found' })
            }

            console.error('BookDeleteController error:', error)
            return res.status(500).json({ message: 'Internal server error' })
        }
    }
}