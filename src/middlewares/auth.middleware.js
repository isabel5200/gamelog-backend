import jwt from 'jsonwebtoken';

export function authMiddleware(req, res, next) {
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Missing or invalid authorization header' });
    }

    const token = header.slice('Bearer '.length);

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);

        req.user = {
            id: Number(payload.sub),
            role: payload.role
        };

        return next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}