import { AggregateRoot } from '@Shared/domain/AggregateRoot'
import { Nullable } from '@Shared/domain/Nullable'
import { DeletedAt } from './ValueObjects/DeletedAt'
import { Email } from './ValueObjects/Email'
import { CreatedAt } from './ValueObjects/CreatedAt'
import { Id } from './ValueObjects/Id'
import { Name } from './ValueObjects/Name'
import { UpdatedAt } from './ValueObjects/UpdatedAt'
import { Password } from './ValueObjects/Password'

export class User extends AggregateRoot {
  constructor(
    readonly id: Id,
    readonly name: Name,
    readonly email: Email,
    readonly password: Password,
    readonly createdAt: CreatedAt,
    readonly updatedAt: UpdatedAt,
    readonly deletedAt: Nullable<DeletedAt>
  ) {
    super()
  }

  static create(
    id: Id,
    name: Name,
    email: Email,
    password: Password,
  ): User {
    return new User(
      id,
      name,
      email,
      password,
      new CreatedAt(new Date()),
      new UpdatedAt(new Date()),
      null
    )
  }



  updatePassword(password: Password): User {
    return new User(
      this.id,
      this.name,
      this.email,
      password,
      this.createdAt,
      this.updatedAt,
      this.deletedAt
    )
  }

  update(name: Name): User {
    return new User(
      this.id,
      name,
      this.email,
      this.password,
      this.createdAt,
      new UpdatedAt(new Date()),
      this.deletedAt
    )
  }

  delete(): User {
    return new User(
      this.id,
      this.name,
      this.email,
      this.password,
      this.createdAt,
      this.updatedAt,
      new DeletedAt(new Date())
    )
  }
}