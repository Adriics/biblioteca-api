import { StringValueObject } from "@Shared/domain/ValueObjects/StringValueObject";
import { InvalidAuthorLength } from "../Errors/InvalidAuthorLength";

export class Author extends StringValueObject {
    constructor(value: string) {
        super(value)
        this.checkifItsValid(value)
    }

    private checkifItsValid(value: string): void {
        if (value.length < 3) throw new InvalidAuthorLength(value)
    }
}