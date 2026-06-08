import { AggregateRoot } from "@Shared/domain/AggregateRoot";


export class Product extends AggregateRoot {
    constructor (
        readonly id: string,
        readonly name: string,
        readonly description: string,
        readonly internalProductId: string
    ) {
        super()
    }

    static create (
        id: string,
        name: string,
        description: string,
        internalProductId: string
    ): Product {
        return new Product(id, name, description, internalProductId)
    }
}