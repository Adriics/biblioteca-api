import Stripe from 'stripe'
import { StripeHttpRepositoryDefinition } from '../domain/persistence/StripeHttpRepositoryDefinition'

export class StripeHttpRepository extends StripeHttpRepositoryDefinition {
    protected client: Stripe.Stripe

    constructor () {
        super()
        this.client = new Stripe(process.env.STRIPE_KEY as string)
    }
}