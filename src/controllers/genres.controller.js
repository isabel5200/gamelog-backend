import { getAllGenres, createGenre, editGenre, deleteGenre } from '../services/genres.service.js';

export const getAllGenresController = async (req, res) => {
    try {
        const genres = await getAllGenres();

        res.json(genres);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching genres' });
    }
};

export const createGenreController = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ message: 'Name is required' });
        }

        const genre = await createGenre(req.body);

        res.status(201).json({
            message: 'Game genre created successfully!',
            data: genre
        });
    } catch (err) {
        if (err.status === 409 && err.message === 'DUPLICATE_GAME_GENRE') {
            return res.status(409).json({ message: 'Game genre already exists' });
        }

        console.error(err);

        res.status(500).json({ message: 'Error creating genre' });
    }
};

export const editGenreController = async (req, res) => {
    try {
        const { name } = req.body;
        const { id } = req.params;

        if (!name) {
            return res.status(400).json({ message: 'Name is required' });
        }

        const genre = await editGenre(id, req.body);

        res.status(200).json({
            message: 'Game genre updated successfully!',
            data: genre
        });
    } catch (err) {
        if (err.status === 409 && err.message === 'DUPLICATE_GAME_GENRE') {
            return res.status(409).json({ message: 'Game genre already exists' });
        }

        console.error(err);

        res.status(500).json({ message: 'Error updating genre' });
    }
};

export const deleteGenreController = async (req, res) => {
    try {
        const { id } = req.params;

        await deleteGenre(id);

        res.status(200).json({
            message: 'Game genre deleted successfully!'
        });
    } catch (err) {
        console.error(err);

        res.status(500).json({ message: 'Error deleting genre' });
    }
};