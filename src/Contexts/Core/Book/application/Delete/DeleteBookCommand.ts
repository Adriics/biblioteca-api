import { Command } from '@Shared/domain/CommandBus/Command'

export class DeleteBookCommand implements Command {
  constructor(
    readonly id: string
  ) { }
}
