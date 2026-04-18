import { UserEntity } from '../entities/user.entity';
import { ICreateUserService } from '../ports/create-user-service.port';
import { IUserRepository } from '../ports/user-repository.ports';

export class CreateUserService implements ICreateUserService {
  private userRepository: IUserRepository;
  constructor(userRepository: IUserRepository) {
    this.userRepository = userRepository;
  }
  async create(email: string, name: string) {
    try {
      const user = new UserEntity();
      user.setName(name);
      user.setEmail(email);
      await this.userRepository.create(user.getEmail(), user.getName());
    } catch (err) {
      throw new Error(String(err));
    }
  }
}
