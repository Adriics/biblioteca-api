import { QueryResponse } from '@Shared/domain/QueryBus/QueryResponse'

export type PresignedUrlBody = {
  readonly url: string
}

export class PresignedUrlResponse implements QueryResponse<PresignedUrlBody> {
  response: PresignedUrlBody

  constructor (url: string) {
    this.response = { url }
  }
}
