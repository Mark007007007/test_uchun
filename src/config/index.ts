export const config = {
  TOKEN: {
    ACCESS_KEY: process.env.JWT_SECRET || 'default_jwt_secret',
    EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1d',
  },
  DB: {
    HOST: process.env.DB_HOST || 'localhost',
    PORT: parseInt(process.env.DB_PORT!, 10) || 5432,
    USERNAME: process.env.DB_USERNAME || 'postgres',
    PASSWORD: process.env.DB_PASSWORD || 'Postgres123',
    DATABASE: process.env.DB_DATABASE || 'library',
  },
  BASE_URL: process.env.BASE_URL
};
