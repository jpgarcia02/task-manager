import { UserRole } from '../users/DomainUser';

export class DomainAuth {
  constructor(
    public readonly userId: number,
    public readonly email: string,
    public readonly role: UserRole
  ) {}

  toJSON() {
    return {
      userId: this.userId,
      email: this.email,
      role: this.role
    };
  }
}
