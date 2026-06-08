import { Product } from "./Product"


export interface ProductRepository {
    createProduct (name: string, description: string): Promise<string>
    updateProduct (product: Product): Promise<void>
}