import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import connectDB from './config/db';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import transactionRoutes from './routes/transactionRoutes';
import vaultRoutes from './routes/vaultRoutes';

dotenv.config();
const app = express();

// Middlewares
app.use(express.json());
app.use(helmet());
app.use(cors({
  origin: [
    'https://fluxfinance-hazel.vercel.app',
    'http://localhost:5173',
    'http://localhost:5174'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/vaults', vaultRoutes);

// Test route
app.get('/', (req, res) => {
  res.status(200).json({ 
    success: true, 
    message: 'Flux API is running 🚀',
    version: '1.0.0'
  });
});

// --- Initialize Vault Routes after test route to avoid conflicts ---
const PORT = process.env.PORT || 5000;
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`\n✅ FLUX API OK!`);
      console.log(`cz Local: http://localhost:${PORT}`);
      console.log(`CZ Connected\n`);
    });
  } catch (error) {
    console.error('Falha...', error);
  }
};

startServer();

export default app;