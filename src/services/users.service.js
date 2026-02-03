import pool from '../db.js';

export async function getUserById(id) {
    const [rows] = await pool.query(
        'SELECT id, email, display_name, role, created_at, updated_at FROM users WHERE id = ? LIMIT 1',
        [id]
    );

    return rows[0] ?? null;
}
