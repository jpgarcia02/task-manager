import { UserRole } from '../../../domain/users/DomainUser';

export class CreateUserCommand {
  constructor(
    public readonly name: string,
    public readonly email: string,
    public readonly password: string,
    public readonly role: UserRole = UserRole.USER
  ) {}
}
