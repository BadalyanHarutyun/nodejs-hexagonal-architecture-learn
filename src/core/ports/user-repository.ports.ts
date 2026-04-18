import { UserEntity } from '../entities/user.entity';

export interface IUserRepository {
  create(email: string, name: string): Promise<void>;
  getAll(): Promise<UserEntity[]>;
}
