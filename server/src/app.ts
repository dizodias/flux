import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import connectDB from './config/db';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';

// Configurações
dotenv.config();
const app = express();

// Middlewares
app.use(express.json());
app.use(helmet());
app.use(cors());
app.use('/api/auth', authRoutes);

// Rota de Teste (Health Check)
app.get('/', (req, res) => {
  res.status(200).json({ 
    success: true, 
    message: 'Flux API is running 🚀',
    version: '1.0.0'
  });
});

export { app, connectDB };