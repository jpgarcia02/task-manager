import { UserRole } from '../../../domain/users/DomainUser';

export class UpdateUserCommand {
  constructor(
    public readonly id: number,
    public readonly name?: string,
    public readonly email?: string,
    public readonly password?: string,
    public readonly role?: UserRole
  ) {}
}
