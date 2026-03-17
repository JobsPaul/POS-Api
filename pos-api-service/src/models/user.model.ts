import { getConnection, sql } from '../config/database';

export interface User {
    Uid: string;
    Username: string;
    Email: string;
    PasswordHash: string;
    RoleName: string;
    CreatedAt: Date;
}

/**
 * Find a user by username from the SQL Server database.
 */
export const findUserByUsername = async (username: string): Promise<User | null> => {
    const pool = await getConnection();
    const result = await pool
        .request()
        .input('username', sql.NVarChar, username)
        .query(`
            SELECT Uid, Username, Email, PasswordHash, RoleName, CreatedAt
            FROM Users
            WHERE Username = @username
        `);

    if (result.recordset.length === 0) {
        return null;
    }

    const row = result.recordset[0];
    return {
        Uid: row.Uid,
        Username: row.Username,
        Email: row.Email,
        PasswordHash: row.PasswordHash,
        RoleName: row.RoleName,
        CreatedAt: new Date(row.CreatedAt),
    };
};

/**
 * Create a new user in the SQL Server database.
 */
export const createUser = async (user: Pick<User, 'Uid' | 'Username' | 'Email' | 'PasswordHash' | 'RoleName'>): Promise<void> => {
    const pool = await getConnection();
    await pool
        .request()
        .input('uid', sql.UniqueIdentifier, user.Uid)
        .input('username', sql.NVarChar, user.Username)
        .input('email', sql.NVarChar, user.Email)
        .input('passwordHash', sql.NVarChar, user.PasswordHash)
        .input('roleName', sql.NVarChar, user.RoleName)
        .query(`
            INSERT INTO Users (Uid, Username, Email, PasswordHash, RoleName, CreatedAt)
            VALUES (@uid, @username, @email, @passwordHash, @roleName, GETDATE())
        `);
};
