import express from 'express';
import cors from 'cors';
import routes from './routes.js';
import { errorMiddleware, notFoundMiddleware } from '../shared/middlewares/error.middleware.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '18mb' }));
app.use('/api', routes);
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
