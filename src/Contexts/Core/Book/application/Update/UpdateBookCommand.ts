import { Command } from "@Shared/domain/CommandBus/Command";

export class UpdateBookCommand implements Command {
    constructor(
        readonly id: string,
        readonly author: string,
        readonly title: string,
        readonly publicationYear: string,
        readonly genre: string,
        readonly isbn: string
    ) { }
}