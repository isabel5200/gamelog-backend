import { getLibrary, getLibraryGame, addToLibrary, updateLibraryGame, removeGameFromLibrary } from '../services/userLibrary.service.js';

export const getLibraryController = async (req, res) => {
    try {
        const userId = req.user.id;
        const { status_id } = req.query;

        const library = await getLibrary(userId, status_id);

        res.status(200).json(library);
    } catch (err) {
        if (err.status === 400 && err.message === 'INVALID_STATUS_ID') {
            return res.status(400).json({ message: 'Invalid status_id' });
        }

        console.error(err);
        res.status(500).json({ message: 'Error fetching game library' });
    }
};

export const getLibraryGameController = async (req, res) => {
    try {
        const userId = req.user.id;
        const { gameId } = req.params;

        const game = await getLibraryGame(userId, gameId);

        if (!game) return res.status(404).json({ message: 'Game not found in library' });

        res.status(200).json(game);
    } catch (err) {
        console.error(err);

        res.status(500).json({ message: 'Error fetching game' });
    }
};

export const addToLibraryController = async (req, res) => {
    try {
        const userId = req.user.id;
        const { game_id, status_id } = req.body;

        if (!game_id) {
            return res.status(400).json({ message: 'Game is required' });
        }

        if (!status_id) {
            return res.status(400).json({ message: 'Game status is required' });
        }

        const libraryGame = await addToLibrary(userId, req.body);

        res.status(201).json({
            message: 'Game added to library successfully!',
            data: libraryGame
        });
    } catch (err) {
        if (err.status === 409 && err.message === 'DUPLICATE_USER_GAME') {
            return res.status(409).json({ message: 'Game already exists in library' });
        }

        console.error(err);

        res.status(500).json({ message: 'Error creating game in library' });
    }
};

export const updateLibraryGameController = async (req, res) => {
    try {
        const userId = req.user.id;
        const { status_id } = req.body;
        const { gameId } = req.params;

        if (!status_id) {
            return res.status(400).json({ message: 'Game status is required' });
        }

        const libraryGame = await updateLibraryGame(userId, gameId, req.body);

        res.status(200).json({
            message: 'Game updated successfully!',
            data: libraryGame
        });
    } catch (err) {
        if (err.status === 404 && err.message === 'GAME_NOT_FOUND') {
            return res.status(404).json({ message: 'Game not found in library' });
        }

        console.error(err);

        res.status(500).json({ message: 'Error updating library' });
    }
};

export const removeGameFromLibraryController = async (req, res) => {
    try {
        const userId = req.user.id;
        const { gameId } = req.params;

        await removeGameFromLibrary(userId, gameId);

        res.status(200).json({
            message: 'Game removed from library successfully!'
        });
    } catch (err) {
        if (err.status === 404 && err.message === 'GAME_NOT_FOUND') {
            return res.status(404).json({ message: 'Game not found in library' });
        }

        console.error(err);

        res.status(500).json({ message: 'Error deleting game from library' });
    }
};