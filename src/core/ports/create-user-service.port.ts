export interface ICreateUserService {
  create(email: string, name: string): Promise<void>;
}
