import * as dotenv from 'dotenv';
dotenv.config();

export const DATABASE_URL = process.env.DATABASE_URL; // .env 파일의 DATABASE_URL 할당
export const PORT = process.env.PORT; //.env 파일의 PORT할당
