import pool from "../db.js";

export async function getAllPlatforms() {
    const [rows] = await pool.query('SELECT id, name FROM platforms ORDER BY name');

    return rows;
};

export async function createPlatform(genre) {
    const { name } = genre;

    try {
        const [result] = await pool.query(
            'INSERT INTO platforms (name) VALUES (?)',
            [name]
        );

        return {
            id: result.insertId,
            name
        }
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            const e = new Error('DUPLICATE_GAME_GENRE');

            e.status = 409;
            throw e;
        }

        throw err;
    }
};

export async function editPlatform(id, platform) {
    const { name } = platform;

    try {
        const [result] = await pool.query(
            'UPDATE platforms SET name = ? WHERE id = ?',
            [name, id]
        );

        if (result.affectedRows === 0) {
            const e = new Error('GAME_NOT_FOUND');
            e.status = 404;
            throw e;
        }

        return {
            id,
            name
        }
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            const e = new Error('DUPLICATE_GAME_PLATFORM');

            e.status = 409;
            throw e;
        }

        throw err;
    }
};

export async function deletePlatform(id) {
    try {
        const [result] = await pool.query(
            'DELETE FROM platforms WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            const e = new Error('GAME_PLATFORM_NOT_FOUND');
            e.status = 404;
            throw e;
        }

        return {
            id
        }
    } catch (err) {
        throw err;
    }
};