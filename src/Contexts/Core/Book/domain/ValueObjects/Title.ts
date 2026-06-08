import { StringValueObject } from '@Shared/domain/ValueObjects/StringValueObject'
import { InvalidTitleLength } from '../Errors/InvalidTitleLength'

export class Title extends StringValueObject {
    constructor(value: string) {
        super(value)
        this.checkifItsValid(value)
    }

    private checkifItsValid(value: string): void {
        if (value.length < 3) throw new InvalidTitleLength(value)
    }
}
