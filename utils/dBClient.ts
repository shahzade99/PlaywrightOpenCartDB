import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config()   // invoking .env file


export async function executeQuery(sql:string, params?: [any])
{
    const connection = await mysql.createConnection({
        host:process.env.DB_HOST,
        port:process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined,
        user:process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME

    })

    const [result] = await connection.execute(sql,params); // in-built execute method within connection to invoke above fn.
    await connection.end();
    return result;
}