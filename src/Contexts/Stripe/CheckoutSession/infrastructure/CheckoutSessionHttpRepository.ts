import { StripeHttpRepository } from "../../Shared/persistence/StripeHttpRepository";
import { CheckoutSession } from "../domain/CheckoutSession";
import { CheckoutSessionRepository } from "../domain/CheckoutSessionRepository";
import { LineItems } from "../domain/LineItems";


export class CheckoutSessionHttpRepository extends StripeHttpRepository implements CheckoutSessionRepository {
    
    async createCheckoutSession (lineItems: LineItems, customer: string, returnUrl: string): Promise<string> {
        const response = await this.client.checkout.sessions.create({ 
            line_items: lineItems,
            customer,
            return_url: returnUrl
        })
        return response.url
    }

}