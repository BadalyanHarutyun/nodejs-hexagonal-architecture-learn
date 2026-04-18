import dotenv from 'dotenv';

dotenv.config();

interface Config {
  server: {
    port: number;
  };
  database: {
    host: string;
    user: string;
    password: string;
    name: string;
    port: number;
  };
}

export const config: Config = {
  server: {
    port: Number(process.env.PORT) || 3000,
  },
  database: {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    name: process.env.DB_NAME || 'test_db',
    port: Number(process.env.DB_PORT) || 3306,
  },
};
