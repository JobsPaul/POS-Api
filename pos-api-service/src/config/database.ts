import sql from 'mssql';
import dotenv from 'dotenv';

dotenv.config();

const dbServerRaw = process.env.DB_SERVER || 'localhost';
let serverName = dbServerRaw;
let instanceName: string | undefined = undefined;

if (dbServerRaw.includes('\\')) {
    const parts = dbServerRaw.split('\\');
    serverName = parts[0];
    instanceName = parts[1];
}

const dbConfig: sql.config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    server: serverName,
    port: parseInt(process.env.DB_PORT || '1433', 10),
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000
    },
    options: {
        encrypt: false, // leave false for local dev
        trustServerCertificate: true,
        ...(instanceName && { instanceName })
    }
};

let pool: sql.ConnectionPool;

export const getConnection = async (): Promise<sql.ConnectionPool> => {
    try {
        if (pool) {
            return pool;
        }
        pool = await sql.connect(dbConfig);
        console.log('Connected to SQL Server successfully');
        return pool;
    } catch (err) {
        console.error('Database connection failed:', err);
        throw err;
    }
};

export { sql };
