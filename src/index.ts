import { CreateUserService } from './core/services/create-user.service';
import { MysqlUserRepository } from './infrastructure/mysql-user-repository.adapter';
import mysql from 'mysql2/promise';
import express from 'express';
import { CreateUserController } from './infrastructure/create-user.controller.adapter';
import { config } from './config';
async function main() {
  try {
    console.log(config);

    const app = express();
    const connection = await mysql.createConnection({
      host: config.database.host,
      user: config.database.user,
      database: config.database.name,
      password: config.database.password,
    });
    const mysqlUserRepository = new MysqlUserRepository(connection);
    const createUserService = new CreateUserService(mysqlUserRepository);
    const createUserController = new CreateUserController(createUserService);
    app.use(express.json());
    app.post('/', createUserController.create.bind(createUserController));

    app.listen(config.server.port, () => console.log('server running port 3000'));
  } catch (err) {
    console.log(err);
  }
}
main();
