export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
  MODERATOR = 'MODERATOR',
}

export class User {
  

  constructor(
    public name: string,
    public email: string,
    public password: string,
    public role: UserRole = UserRole.USER,
    public id?: number,
  ) {}

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      role: this.role
    };
  }
}
