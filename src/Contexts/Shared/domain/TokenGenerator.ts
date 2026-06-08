export interface TokenGenerator {
    run(payload: Record<string, unknown>): string
}