import { ICreateUserService } from '../core/ports/create-user-service.port';
import { Request, Response } from 'express';
export class CreateUserController {
  private readonly createUserService: ICreateUserService;
  constructor(createUserService: ICreateUserService) {
    this.createUserService = createUserService;
  }

  async create(req: Request<{ body: { email: string; name: string } }>, res: Response) {
    try {
      console.log('###', req.body);
      const { email, name } = req.body;
      await this.createUserService.create(email, name);
      res.status(200).send({ message: 'success' });
    } catch (error) {
      console.log(error);
      res.status(400).send({ detail: String(error) });
    }
  }
}
