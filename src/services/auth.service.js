import pool from '../db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { SALT_ROUNDS } from '../utils/consts.js';

function signToken(user) {
    return jwt.sign(
        { role: user.role },
        process.env.JWT_SECRET,
        { subject: String(user.id), expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );
}

export async function registerUser(data) {
    const { email, password, display_name } = data;

    const password_hash = await bcrypt.hash(password, SALT_ROUNDS);

    try {
        const [result] = await pool.query(
            'INSERT INTO users (email, password_hash, display_name, role) VALUES (?, ?, ?, ?)',
            [email, password_hash, display_name, 2]
        );

        return {
            id: result.insertId,
            email,
            display_name,
        };
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            const e = new Error('EMAIL_ALREADY_EXISTS');
            e.status = 409;

            throw e;
        }

        throw err;
    }
}

export async function loginUser(data) {
    const { email, password } = data;

    const [rows] = await pool.query(
        'SELECT id, email, password_hash, display_name, role FROM users WHERE email = ? LIMIT 1',
        [email]
    );

    const user = rows[0];

    if (!user) {
        const e = new Error('INVALID_CREDENTIALS');
        e.status = 401;
        throw e;
    }

    const ok = await bcrypt.compare(password, user.password_hash);

    if (!ok) {
        const e = new Error('INVALID_CREDENTIALS');
        e.status = 401;
        throw e;
    }

    const token = signToken(user);

    return {
        token,
        user: {
            id: user.id,
            email: user.email,
            display_name: user.display_name,
            role: user.role
        }
    };
}
