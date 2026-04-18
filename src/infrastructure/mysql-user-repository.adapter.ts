import { IUserEntity, UserEntity } from '../core/entities/user.entity';
import { IUserRepository } from '../core/ports/user-repository.ports';
// Import the Pool or Connection type specifically from the promise sub-module
import { ResultSetHeader, Connection, RowDataPacket } from 'mysql2/promise';
interface IUserEntityRow extends RowDataPacket, IUserEntity {}
export class MysqlUserRepository implements IUserRepository {
  // Explicitly typing this as mysql.Connection from the promise import
  private connection: Connection;

  constructor(connection: Connection) {
    this.connection = connection;
  }

  async create(email: string, name: string): Promise<void> {
    try {
      const user = new UserEntity();
      user.setEmail(email);
      user.setName(name);

      // Use execute<ResultSetHeader> to get proper typing for the result
      const [result] = await this.connection.execute<ResultSetHeader>(
        'INSERT INTO users (email, name) VALUES (?, ?)',
        [user.getEmail(), user.getName()],
      );

      console.log('Inserted ID:', result.insertId);
    } catch (err) {
      throw new Error(String(err));
    }
  }

  async getAll(): Promise<UserEntity[]> {
    try {
      const [rows] = await this.connection.execute<IUserEntityRow[]>('SELECT * FROM users');

      return rows.map((row) => {
        const u = new UserEntity();
        u.setEmail(row.email);
        u.setName(row.name);
        return u;
      });
    } catch (err) {
      throw new Error(String(err));
    }
  }
}
