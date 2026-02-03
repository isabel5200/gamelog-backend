import { getAllGames, createGame, editGame, deleteGame } from '../services/games.service.js';

export const getAllGamesController = async (req, res) => {
    try {
        const games = await getAllGames();

        res.json(games);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching games' });
    }
};

export const createGameController = async (req, res) => {
    try {
        const { title } = req.body;

        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }

        const game = await createGame(req.body);

        res.status(201).json({
            message: 'Game created successfully!',
            data: game
        });
    } catch (err) {
        if (err.status === 409 && err.message === 'DUPLICATE_GAME_TITLE') {
            return res.status(409).json({ message: 'Game title already exists' });
        }

        console.error(err);

        res.status(500).json({ message: 'Error creating game' });
    }
};

export const editGameController = async (req, res) => {
    try {
        const { title } = req.body;
        const { id } = req.params;

        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }

        const game = await editGame(id, req.body);

        res.status(200).json({
            message: 'Game updated successfully!',
            data: game
        });
    } catch (err) {
        if (err.status === 409 && err.message === 'DUPLICATE_GAME_TITLE') {
            return res.status(409).json({ message: 'Game title already exists' });
        }

        console.error(err);

        res.status(500).json({ message: 'Error updating game' });
    }
};

export const deleteGameController = async (req, res) => {
    try {
        const { id } = req.params;

        await deleteGame(id);

        res.status(200).json({
            message: 'Game deleted successfully!'
        });
    } catch (err) {
        console.error(err);

        res.status(500).json({ message: 'Error deleting game' });
    }
};