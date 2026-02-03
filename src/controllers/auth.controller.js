import { registerUser, loginUser } from '../services/auth.service.js';

export const register = async (req, res) => {
    try {
        const { email, password, display_name } = req.body;

        if (!email) return res.status(400).json({ message: 'email is required' });
        if (!password) return res.status(400).json({ message: 'password is required' });
        if (!display_name) return res.status(400).json({ message: 'display_name is required' });

        const user = await registerUser(req.body);

        res.status(201).json({
            message: 'User registered successfully',
            data: user
        });
    } catch (err) {
        if (err.status === 409 && err.message === 'EMAIL_ALREADY_EXISTS') {
            return res.status(409).json({ message: 'Email already exists' });
        }

        console.error(err);

        res.status(500).json({ message: 'Error registering user' });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email) return res.status(400).json({ message: 'email is required' });
        if (!password) return res.status(400).json({ message: 'password is required' });

        const result = await loginUser(req.body);

        res.status(200).json({
            message: 'Login successful',
            data: result
        });
    } catch (err) {
        if (err.status === 401 && err.message === 'INVALID_CREDENTIALS') {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        console.error(err);

        res.status(500).json({ message: 'Error logging in' });
    }
};