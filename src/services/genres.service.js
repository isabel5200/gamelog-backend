import pool from "../db.js";

export async function getAllGenres() {
    const [rows] = await pool.query('SELECT id, name FROM genres ORDER BY name');

    return rows;
};

export async function createGenre(genre) {
    const { name } = genre;

    try {
        const [result] = await pool.query(
            'INSERT INTO genres (name) VALUES (?)',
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

export async function editGenre(id, genre) {
    const { name } = genre;

    try {
        const [result] = await pool.query(
            'UPDATE genres SET name = ? WHERE id = ?',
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
            const e = new Error('DUPLICATE_GAME_GENRE');

            e.status = 409;
            throw e;
        }

        throw err;
    }
};

export async function deleteGenre(id) {
    try {
        const [result] = await pool.query(
            'DELETE FROM genres WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            const e = new Error('GAME_GENRE_NOT_FOUND');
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