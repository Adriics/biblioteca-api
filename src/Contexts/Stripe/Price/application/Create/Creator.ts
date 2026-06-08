import { Price } from "../../domain/Price";
import { PriceRepository } from "../../domain/PriceRepository";


export class Creator {
    constructor ( private readonly priceRepository: PriceRepository ) {}

    async run (
        productId: string,
        currency: string,
        unitAmount: number
    ) {
        const stripePriceId = await this.priceRepository.createPrice(productId, currency, unitAmount)

        const price = Price.create(stripePriceId, productId, currency, unitAmount)

        await this.repository.persist(price)

    }
}