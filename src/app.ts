import express from 'express';
import cors from 'cors';
import chatRoutes from './routes/chat.routes';
import { exp } from 'firebase/firestore/pipelines';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/chats', chatRoutes);

export default app;