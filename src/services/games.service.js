import pool from "../db.js";

export async function getAllGames() {
    const [rows] = await pool.query(
        `SELECT 
            g.id,
            g.title,
            g.release_year,
            g.developer,
            g.cover_url,
            gn.id AS genre_id,
            gn.name AS genre,
            p.id AS platform_id,
            p.name AS platform
        FROM games g 
        LEFT JOIN game_genres gr ON gr.game_id = g.id 
        LEFT JOIN genres gn ON gn.id = gr.genre_id 
        LEFT JOIN game_platforms gp ON gp.game_id = g.id 
        LEFT JOIN platforms p ON p.id = gp.platform_id
        ORDER BY g.title`
    );

    const gamesMap = new Map();

    for (const row of rows) {
        if (!gamesMap.has(row.id)) {
            gamesMap.set(row.id, {
                id: row.id,
                title: row.title,
                release_year: row.release_year,
                developer: row.developer,
                cover_url: row.cover_url,
                genres: [],
                platforms: []
            });
        }

        const game = gamesMap.get(row.id);

        if (row.genre_id && !game.genres.some(g => g.id === row.genre_id)) {
            game.genres.push({
                id: row.genre_id,
                name: row.genre
            });
        }

        if (row.platform_id && !game.platforms.some(p => p.id === row.platform_id)) {
            game.platforms.push({
                id: row.platform_id,
                name: row.platform
            });
        }
    }

    return Array.from(gamesMap.values());
};

export async function createGame(game) {
    const { title, release_year, developer, cover_url, genre_id = [], platform_id = [] } = game;
    const conn = await pool.getConnection();

    try {
        await conn.beginTransaction();

        const [result] = await conn.query(
            'INSERT INTO games (title, release_year, developer, cover_url) VALUES (?, ?, ?, ?)',
            [title, release_year ?? null, developer ?? null, cover_url ?? null]
        );

        const gameId = result.insertId;

        if (Array.isArray(genre_id) && genre_id.length > 0) {
            const values = genre_id.map(genreId => [gameId, genreId]);

            await conn.query(
                'INSERT IGNORE INTO game_genres (game_id, genre_id) VALUES ?',
                [values]
            );
        }

        if (Array.isArray(platform_id) && platform_id.length > 0) {
            const values = platform_id.map(platformId => [gameId, platformId]);

            await conn.query(
                'INSERT IGNORE INTO game_platforms (game_id, platform_id) VALUES ?',
                [values]
            );
        }

        await conn.commit();

        return {
            id: gameId,
            title,
            release_year,
            developer,
            cover_url,
            genre_id,
            platform_id
        };
    } catch (err) {
        await conn.rollback();

        if (err.code === 'ER_DUP_ENTRY') {
            const e = new Error('DUPLICATE_GAME_TITLE');

            e.status = 409;
            throw e;
        }

        throw err;
    } finally {
        conn.release();
    }
};

export async function editGame(id, game) {
    const { title, release_year, developer, cover_url, genre_id, platform_id } = game;
    const conn = await pool.getConnection();

    try {
        await conn.beginTransaction();

        const [result] = await conn.query(
            `UPDATE games
                SET title = ?, release_year = ?, developer = ?, cover_url = ?
             WHERE id = ?`,
            [title, release_year ?? null, developer ?? null, cover_url ?? null, id]
        );

        if (Array.isArray(genre_id)) {
            await conn.query('DELETE FROM game_genres WHERE game_id = ?', [id]);

            if (genre_id.length > 0) {
                const values = genre_id.map(genreId => [id, genreId]);

                await conn.query(
                    'INSERT IGNORE INTO game_genres (game_id, genre_id) VALUES ?',
                    [values]
                );
            }
        }

        if (Array.isArray(platform_id)) {
            await conn.query('DELETE FROM game_platforms WHERE game_id = ?', [id]);

            if (platform_id.length > 0) {
                const values = platform_id.map(platformId => [id, platformId]);

                await conn.query(
                    'INSERT IGNORE INTO game_platforms (game_id, platform_id) VALUES ?',
                    [values]
                );
            }
        }

        if (result.affectedRows === 0) {
            const e = new Error('GAME_NOT_FOUND');
            e.status = 404;
            throw e;
        }

        await conn.commit();

        return {
            title,
            release_year,
            developer,
            cover_url,
            genre_id,
            platform_id
        };
    } catch (err) {
        await conn.rollback();

        if (err.code === 'ER_DUP_ENTRY') {
            const e = new Error('DUPLICATE_GAME_TITLE');

            e.status = 409;
            throw e;
        }

        throw err;
    } finally {
        conn.release();
    }
};

export async function deleteGame(id) {
    const conn = await pool.getConnection();

    try {
        await conn.beginTransaction();

        await conn.query('DELETE FROM game_genres WHERE game_id = ?', [id]);
        await conn.query('DELETE FROM game_platforms WHERE game_id = ?', [id]);

        const [result] = await conn.query('DELETE FROM games WHERE id = ?', [id]);

        if (result.affectedRows === 0) {
            const e = new Error('GAME_NOT_FOUND');
            e.status = 404;
            throw e;
        }

        await conn.commit();

        return {
            id: id
        };
    } catch (err) {
        await conn.rollback();

        throw err;
    } finally {
        conn.release();
    }
};