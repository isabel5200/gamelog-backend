import { getUserById } from '../services/users.service.js';

export const getUserByIdController = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await getUserById(userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({
            message: 'OK',
            data: user
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching profile' });
    }
};