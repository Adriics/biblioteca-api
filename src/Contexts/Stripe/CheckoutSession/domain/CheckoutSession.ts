import { AggregateRoot } from "@Shared/domain/AggregateRoot";
import { LineItems } from "./LineItems";


export class CheckoutSession extends AggregateRoot {
    constructor (
        private readonly id: string,
        private readonly lineItems: LineItems,
        private readonly customer: string    
    )  {}

    static create (
        id: string,
        lineItems: LineItems,
        customer: string
    ): CheckoutSession {
        return new CheckoutSession(id, lineItems, customer)
    }
}