import { StripeHttpRepository } from "../../Shared/persistence/StripeHttpRepository";
import { Price } from "../domain/Price";
import { PriceRepository } from "../domain/PriceRepository";


export class PriceHttpRepository extends StripeHttpRepository implements PriceRepository {
    
    async createPrice (productId: string, currency: string, unitAmount: number): Promise<string> {
        const response = await this.client.prices.create({ product: productId, currency, unit_amount: unitAmount })
        return response.id
    }

}