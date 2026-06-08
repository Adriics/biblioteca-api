import { Product } from "../../domain/Product";
import { ProductRepository } from "../../domain/ProductRepository";


export class Creator {
    constructor ( private readonly productRepository: ProductRepository ) {}

    async run (
        name: string,
        description: string,
        internalProductId: string
    ) {
        const stripeProductId = await this.productRepository.createProduct(name, description)

        const product = Product.create(stripeProductId, name, description, internalProductId)

        await this.repository.persist(product)

    }
}