import { AggregateRoot } from "@Shared/domain/AggregateRoot";


export class Price extends AggregateRoot {
    constructor (
        readonly id: string,
        readonly productId: string,
        readonly currency: string,
        readonly unitAmount: number
    ) {
        super()
    }

    static create (
        id: string,
        productId: string,
        currency: string,
        unitAmount: number
    ): Price {
        return new Price(id, productId, currency, unitAmount)
    }
}