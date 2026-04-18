import { UserEntity } from '../core/entities/user.entity';
import { IUserRepository } from '../core/ports/user-repository.ports';

export class InMemoryUserRepository implements IUserRepository {
  private arr: UserEntity[] = [];
  async create(email: string, name: string): Promise<void> {
    try {
      const user = new UserEntity();
      user.setEmail(email);
      user.setName(name);

      this.arr.push(user);
    } catch (err) {
      throw new Error(String(err));
    }
  }
  async getAll(): Promise<UserEntity[]> {
    return this.arr;
  }
}
