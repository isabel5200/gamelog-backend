// export function requireRole(role) {
//     return (req, res, next) => {
//         if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
//         if (req.user.role !== role) return res.status(403).json({ message: 'Forbidden' });

//         next();
//     };
// }

export function requireAdmin(req, res, next) {
    if (!req.user) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    if (req.user.role !== 1) {
        return res.status(403).json({ message: 'Forbidden: admin only' });
    }

    next();
}

export function requiredUser(req, res, next) {
    if (!req.user) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    if (req.user.role !== 2) {
        return res.status(403).json({ message: 'Forbidden: user only' });
    }

    next();
}
