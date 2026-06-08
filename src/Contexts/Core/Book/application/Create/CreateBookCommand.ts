import { Command } from '@Shared/domain/CommandBus/Command'

export class CreateBookCommand implements Command {
  constructor(
    readonly id: string,
    readonly title: string,
    readonly author: string,
    readonly publicationYear: string,
    readonly genre: string,
    readonly isbn: string
  ) { }
}
