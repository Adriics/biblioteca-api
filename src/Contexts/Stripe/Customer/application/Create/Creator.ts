import { Customer } from "../../domain/Customer"


export class Creator {

    async run (
        internalId: string,
        name: string,
        email: string
    ) {
        const customerId = '' /* ... create customer in stripe */

        const customer = Customer.create(customerId, name, email, internalId)

        await this.repository.persist(customer)
    }

}