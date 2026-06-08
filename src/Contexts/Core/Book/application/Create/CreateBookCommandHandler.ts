import { CommandHandler } from '@Shared/domain/CommandBus/CommandHandler'
import { CreateBookCommand } from './CreateBookCommand'
import { Command } from '@Shared/domain/CommandBus/Command'
import { Creator } from './Creator'
import { Id } from '@Core/Book/domain/ValueObjects/Id'
import { Title } from '@Core/Book/domain/ValueObjects/Title'
import { PublicationYear } from '@Core/Book/domain/ValueObjects/PublicationYear'
import { Genre } from '@Core/Book/domain/ValueObjects/Genre'
import { Isbn } from '@Core/Book/domain/ValueObjects/Isbn'
import { Author } from '@Core/Book/domain/ValueObjects/Author'

export class CreateBookCommandHandler implements CommandHandler<CreateBookCommand> {
  constructor(private readonly creator: Creator) { }

  subscribedTo(): Command {
    return CreateBookCommand
  }

  async handle(command: CreateBookCommand): Promise<void> {
    await this.creator.run(
      new Id(command.id),
      new Title(command.title),
      new Author(command.author),
      new PublicationYear(command.publicationYear),
      new Genre(command.genre),
      new Isbn(command.isbn)
    )
  }
}
