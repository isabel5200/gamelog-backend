import pool from "../db.js";

export async function getLibrary(userId, statusId = null) {
    const where = ['ug.user_id = ?'];
    const params = [userId];

    if (statusId !== null && statusId !== undefined && statusId !== '') {
        const sid = Number(statusId);

        if (!Number.isInteger(sid) || sid <= 0) {
            const e = new Error('INVALID_STATUS_ID');
            e.status = 400;
            throw e;
        }

        where.push('ug.status_id = ?');
        params.push(sid);
    }

    const [rows] = await pool.query(
        `SELECT ug.id AS user_game_id,
            g.id  AS game_id,
            g.title,
            g.cover_url,
            g.developer,
            g.release_year,
            gs.id AS status_id,
            ug.started_at,
            ug.finished_at,
            ug.rating,
            ug.review,
            gs.code,
            gs.label
     FROM user_games ug
     INNER JOIN games g ON g.id = ug.game_id
     INNER JOIN game_statuses gs ON gs.id = ug.status_id
     WHERE ${where.join(' AND ')}
     ORDER BY g.title`,
        params
    );

    return rows;
}

export async function getLibraryGame(userId, gameId) {
    const [rows] = await pool.query(
        `SELECT ug.id AS user_game_id,
                g.id  AS game_id,
                g.title,
                g.cover_url,
                g.developer,
                g.release_year,
                gs.id AS status_id,
                ug.started_at,
                ug.finished_at,
                ug.rating,
                ug.review,
                gs.code,
                gs.label
        FROM user_games ug
            INNER JOIN games g ON g.id = ug.game_id
            INNER JOIN game_statuses gs ON gs.id = ug.status_id
        WHERE ug.user_id = ? AND ug.game_id = ?
        LIMIT 1`,
        [userId, gameId]
    );

    return rows[0] ?? null;
}

export async function addToLibrary(userId, game) {
    const { game_id, status_id, started_at, finished_at, rating, review } = game;

    try {
        await pool.query(
            'INSERT INTO user_games (user_id, game_id, status_id, started_at, finished_at, rating, review) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [userId, game_id, status_id, started_at ?? null, finished_at ?? null, rating ?? null, review ?? null]
        );

        return {
            game_id,
            status_id,
            started_at,
            finished_at,
            rating,
            review
        };
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            const e = new Error('DUPLICATE_USER_GAME');

            e.status = 409;
            throw e;
        }

        throw err;
    }
};

export async function updateLibraryGame(userId, gameId, game) {
    const { status_id, started_at, finished_at, rating, review } = game;

    try {
        const [result] = await pool.query(
            `UPDATE user_games
                SET status_id = ?, started_at = ?, finished_at = ?, rating = ?, review = ?
             WHERE user_id = ? AND game_id = ?`,
            [status_id, started_at ?? null, finished_at ?? null, rating ?? null, review ?? null, userId, gameId]
        );

        if (result.affectedRows === 0) {
            const e = new Error('GAME_NOT_FOUND');
            e.status = 404;
            throw e;
        }

        return {
            gameId,
            status_id,
            started_at,
            finished_at,
            rating,
            review
        };
    } catch (err) {
        throw err;
    }
};

export async function removeGameFromLibrary(userId, gameId) {
    try {
        const [result] = await pool.query('DELETE FROM user_games WHERE user_id = ? AND game_id = ?', [userId, gameId]);

        if (result.affectedRows === 0) {
            const e = new Error('GAME_NOT_FOUND');
            e.status = 404;
            throw e;
        }

        return {
            id: gameId
        };
    } catch (err) {
        throw err;
    }
};