import { Query } from '@Shared/domain/QueryBus/Query'

export class FindBookByIdQuery implements Query {
    constructor(
        readonly id: string
    ) { }
}
