import { UserEntityEmailVerfication } from './user-entity.error';

export interface IUserEntity {
  id: number;
  name: string;
  email: string;
}
export class UserEntity implements IUserEntity {
  public id!: number;
  public name!: string;
  public email!: string;

  setName(name: string): void {
    this.name = name;
  }
  setEmail(email: string): void {
    if (!email.includes('@')) {
      throw new UserEntityEmailVerfication();
    }
    this.email = email;
  }
  getEmail(): string {
    return this.email;
  }
  getName(): string {
    return this.name;
  }
}
