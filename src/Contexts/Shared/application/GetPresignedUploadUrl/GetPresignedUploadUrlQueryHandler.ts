import { QueryHandler } from '@Shared/domain/QueryBus/QueryHandler'
import { Query } from '@Shared/domain/QueryBus/Query'
import { PresignedUrlResponse } from '@Shared/application/PresignedUrlResponse'
import { GetPresignedUploadUrlQuery } from './GetPresignedUploadUrlQuery'
import { PresignedUploadUrlGetter } from './PresignedUploadUrlGetter'

export class GetPresignedUploadUrlQueryHandler implements QueryHandler<GetPresignedUploadUrlQuery, PresignedUrlResponse> {
  constructor (private readonly getter: PresignedUploadUrlGetter) {}

  subscribedTo (): Query {
    return GetPresignedUploadUrlQuery
  }

  async handle (data: GetPresignedUploadUrlQuery): Promise<PresignedUrlResponse> {
    const url = await this.getter.run(data.key)
    return new PresignedUrlResponse(url)
  }
}
