import jwt from 'jsonwebtoken'
import { TokenGenerator } from '@Shared/domain/TokenGenerator'

export class JwtTokenGenerator implements TokenGenerator {
    constructor(private readonly secret: string) { }

    run(payload: Record<string, unknown>): string {
        return jwt.sign(payload, this.secret, {
            expiresIn: '1h',
            algorithm: 'HS512'
        })
    }
}