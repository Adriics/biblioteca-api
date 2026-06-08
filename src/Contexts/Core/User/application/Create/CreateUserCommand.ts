import { Command } from '@Shared/domain/CommandBus/Command'

export class CreateUserCommand implements Command {
  constructor(
    readonly name: string,
    readonly email: string,
    readonly password: string
  ) { }
}
