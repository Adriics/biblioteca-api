import { Price } from "./Price"


export interface PriceRepository {
    createPrice (productId: string, currency: string, unitAmount: number): Promise<string>
    updatePrice (price: Price): Promise<void>
}