import { StringValueObject } from "@Shared/domain/ValueObjects/StringValueObject"
import { InvalidIsbnFormat } from "../Errors/InvalidIsbnFormat"

export class Isbn extends StringValueObject {
    constructor(value: string) {
        super(value)
        this.checkifItsValid(value)
    }

    private checkifItsValid(value: string): void {
        if (!/^[0-9]{10}$/.test(value)) throw new InvalidIsbnFormat(value)
    }
}