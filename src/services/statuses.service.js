import pool from "../db.js";

export async function getAllStatuses() {
    const [rows] = await pool.query('SELECT id, code, label FROM game_statuses ORDER BY code');

    return rows;
};