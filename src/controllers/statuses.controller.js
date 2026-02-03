import { getAllStatuses } from '../services/statuses.service.js';

export const getAllStatusesController = async (req, res) => {
    try {
        const statuses = await getAllStatuses();

        res.json(statuses);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching statuses' });
    }
};