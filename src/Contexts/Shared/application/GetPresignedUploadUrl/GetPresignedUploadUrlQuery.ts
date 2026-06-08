import { Query } from '@Shared/domain/QueryBus/Query'

export class GetPresignedUploadUrlQuery implements Query {
  constructor (readonly key: string) {}
}
