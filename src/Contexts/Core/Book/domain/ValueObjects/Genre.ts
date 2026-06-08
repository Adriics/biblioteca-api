import { StringValueObject } from "@Shared/domain/ValueObjects/StringValueObject";
import { InvalidGenreLength } from "../Errors/InvalidGenreLength";

export class Genre extends StringValueObject {
    constructor(value: string) {
        super(value)
        this.checkifItsValid(value)
    }

    private checkifItsValid(value: string): void {
        if (value.length < 3) throw new InvalidGenreLength(value)
    }
}