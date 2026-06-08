import { AggregateRoot } from "@Shared/domain/AggregateRoot";


export class Customer extends AggregateRoot {
    constructor (
        readonly id: string,
        readonly name: string,
        readonly email: string,
        readonly internalId: string
    ) {}

    static create (
        id: string,
        name: string,
        email: string,
        internalId: string
    ): Customer {
        return new Customer(id, name, email, internalId)
    }
}