import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { findUserByUsername, createUser } from '../models/user.model';
import { JwtPayload } from '../types/jwt.payload';
import { ApiResponse } from '../utils/response.util';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_super_secret_key_for_dev_only';
const JWT_EXPIRES_IN = '1d'; // Token valid for 1 day

export const login = async (req: Request, res: Response): Promise<void> => {
    const { username, password } = req.body;

    if (!username || !password) {
        ApiResponse.error(res, 'Username and password are required', null, 400);
        return;
    }

    try {
        // Find user by username from SQL Server
        const user = await findUserByUsername(username);

        if (!user) {
            ApiResponse.error(res, 'Invalid credentials', null, 401);
            return;
        }

        // Verify password using bcrypt
        const isMatch = await bcrypt.compare(password, user.PasswordHash);

        if (!isMatch) {
            ApiResponse.error(res, 'Invalid credentials', null, 401);
            return;
        }

        // Create JWT Payload containing Role and UID
        const payload: JwtPayload = {
            Uid: user.Uid,
            Username: user.Username,
            RoleName: user.RoleName,
        };

        // Sign JWT Token
        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

        ApiResponse.success(res, 'Login successful', {
            token,
            user: {
                Uid: user.Uid,
                Username: user.Username,
                RoleName: user.RoleName,
            },
        });
    } catch (err) {
        console.error('Login error:', err);
        ApiResponse.error(res, 'Internal server error', err);
    }
};

export const register = async (req: Request, res: Response): Promise<void> => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        ApiResponse.error(res, 'Username, email, and password are required', null, 400);
        return;
    }

    try {
        // Check if user already exists
        const existingUser = await findUserByUsername(username);
        if (existingUser) {
            ApiResponse.error(res, 'Username already exists', null, 409);
            return;
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Define user properties
        const uid = crypto.randomUUID();
        const roleName = 'Cashier';

        // Save new user to the database
        await createUser({
            Uid: uid,
            Username: username,
            Email: email,
            PasswordHash: passwordHash,
            RoleName: roleName,
        });

        ApiResponse.success(res, 'User registered successfully', {
            user: {
                uid,
                username,
                email,
                role: roleName,
            },
        }, 201);
    } catch (err) {
        console.error('Registration error:', err);
        ApiResponse.error(res, 'Internal server error', err);
    }
};
