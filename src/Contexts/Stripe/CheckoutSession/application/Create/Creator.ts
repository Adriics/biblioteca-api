import { CheckoutSession } from "../../domain/CheckoutSession";
import { CheckoutSessionRepository } from "../../domain/CheckoutSessionRepository";
import { LineItems } from "../../domain/LineItems";


export class Creator {

    constructor ( private readonly checkoutSessionRepository: CheckoutSessionRepository ) {}

    private RETURN_URL = process.env.BILLING_RETURN_URL as string

    async run (
        id: string,
        lineItems: LineItems,
        customer: string
    ) {
        const url = await this.checkoutSessionRepository.createCheckoutSession(lineItems, customer, this.RETURN_URL)

        const checkoutSession = CheckoutSession.create(id, lineItems, customer)

        await this.repoistory.persist(checkoutSession)
    }

}