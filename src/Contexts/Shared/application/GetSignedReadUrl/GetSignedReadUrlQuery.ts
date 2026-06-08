import { Query } from '@Shared/domain/QueryBus/Query'

export class GetSignedReadUrlQuery implements Query {
  constructor (readonly key: string) {}
}
