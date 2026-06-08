import { CommandHandler } from '@Shared/domain/CommandBus/CommandHandler'
import { DeleteBookCommand } from './DeleteBookCommand'
import { Command } from '@Shared/domain/CommandBus/Command'
import { Deleter } from './Deleter'
import { Id } from '@Core/Book/domain/ValueObjects/Id'

export class DeleteBookCommandHandler implements CommandHandler<DeleteBookCommand> {
  constructor(private readonly deleter: Deleter) { }

  subscribedTo(): Command {
    return DeleteBookCommand
  }

  async handle(command: DeleteBookCommand): Promise<void> {
    await this.deleter.run(
      new Id(command.id)
    )
  }
}