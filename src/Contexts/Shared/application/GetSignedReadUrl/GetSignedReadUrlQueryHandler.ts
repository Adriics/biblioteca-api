import { QueryHandler } from '@Shared/domain/QueryBus/QueryHandler'
import { Query } from '@Shared/domain/QueryBus/Query'
import { PresignedUrlResponse } from '@Shared/application/PresignedUrlResponse'
import { GetSignedReadUrlQuery } from './GetSignedReadUrlQuery'
import { SignedReadUrlGetter } from './SignedReadUrlGetter'

export class GetSignedReadUrlQueryHandler implements QueryHandler<GetSignedReadUrlQuery, PresignedUrlResponse> {
  constructor (private readonly getter: SignedReadUrlGetter) {}

  subscribedTo (): Query {
    return GetSignedReadUrlQuery
  }

  async handle (data: GetSignedReadUrlQuery): Promise<PresignedUrlResponse> {
    const url = await this.getter.run(data.key)
    return new PresignedUrlResponse(url)
  }
}
