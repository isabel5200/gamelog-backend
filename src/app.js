import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import gamesRoutes from './routes/games.routes.js';
import genresRoutes from './routes/genres.routes.js';
import platformsRoutes from './routes/platforms.routes.js';
import statusesRoutes from './routes/statuses.routes.js';
import userLibraryRoutes from './routes/userLibrary.routes.js';
import authRoutes from './routes/auth.routes.js';
import meRoutes from './routes/me.routes.js';

const app = express();
dotenv.config();

app.use(cors({
    origin: (process.env.CORS_ORIGIN || 'http://localhost:5173').split(','),
    credentials: true
}));
app.use(express.json());
app.set('port', process.env.PORT || 3000);
app.use('/api/games', gamesRoutes);
app.use('/api/genres', genresRoutes);
app.use('/api/platforms', platformsRoutes);
app.use('/api/statuses', statusesRoutes);
app.use('/api/me/library', userLibraryRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/me', meRoutes);

app.listen(app.get('port'), () => {
    console.log(`Server on port ${app.get('port')}`);
});