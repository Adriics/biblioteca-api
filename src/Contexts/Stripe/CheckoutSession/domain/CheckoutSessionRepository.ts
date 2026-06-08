import { LineItems } from "./LineItems";


export interface CheckoutSessionRepository {
    createCheckoutSession (lineItems: LineItems, customer: string, returnUrl: string): Promise<string>
}