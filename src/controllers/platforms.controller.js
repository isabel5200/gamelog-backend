import { getAllPlatforms, createPlatform, editPlatform, deletePlatform } from '../services/platforms.service.js';

export const getAllPlatformsController = async (req, res) => {
    try {
        const platforms = await getAllPlatforms();

        res.json(platforms);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching platforms' });
    }
};

export const createPlatformController = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ message: 'Name is required' });
        }

        const platform = await createPlatform(req.body);

        res.status(201).json({
            message: 'Game platform created successfully!',
            data: platform
        });
    } catch (err) {
        if (err.status === 409 && err.message === 'DUPLICATE_GAME_PLATFORM') {
            return res.status(409).json({ message: 'Game platform already exists' });
        }

        console.error(err);

        res.status(500).json({ message: 'Error creating platform' });
    }
};

export const editPlatformController = async (req, res) => {
    try {
        const { name } = req.body;
        const { id } = req.params;

        if (!name) {
            return res.status(400).json({ message: 'Name is required' });
        }

        const platform = await editPlatform(id, req.body);

        res.status(200).json({
            message: 'Game platform updated successfully!',
            data: platform
        });
    } catch (err) {
        if (err.status === 409 && err.message === 'DUPLICATE_GAME_PLATFORM') {
            return res.status(409).json({ message: 'Game platform already exists' });
        }

        console.error(err);

        res.status(500).json({ message: 'Error updating platform' });
    }
};

export const deletePlatformController = async (req, res) => {
    try {
        const { id } = req.params;

        await deletePlatform(id);

        res.status(200).json({
            message: 'Game platform deleted successfully!'
        });
    } catch (err) {
        console.error(err);

        res.status(500).json({ message: 'Error deleting platform' });
    }
};