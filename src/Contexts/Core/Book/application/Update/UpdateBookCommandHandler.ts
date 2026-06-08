import { CommandHandler } from "@Shared/domain/CommandBus/CommandHandler";
import { UpdateBookCommand } from "./UpdateBookCommand";
import { Command } from "@Shared/domain/CommandBus/Command";
import { Updater } from "./Updater";
import { Id } from "@Core/Book/domain/ValueObjects/Id";
import { Author } from "@Core/Book/domain/ValueObjects/Author";
import { Title } from "@Core/Book/domain/ValueObjects/Title";
import { PublicationYear } from "@Core/Book/domain/ValueObjects/PublicationYear";
import { Genre } from "@Core/Book/domain/ValueObjects/Genre";
import { Isbn } from "@Core/Book/domain/ValueObjects/Isbn";


export class UpdateBookCommandHandler implements CommandHandler<UpdateBookCommand> {
    constructor(private readonly udpater: Updater) { }

    subscribedTo(): Command {
        return UpdateBookCommand
    }

    async handle(command: UpdateBookCommand): Promise<void> {
        await this.udpater.run(
            new Id(command.id),
            new Author(command.author),
            new Title(command.title),
            new PublicationYear(command.publicationYear),
            new Genre(command.genre),
            new Isbn(command.isbn)
        )
    }
}