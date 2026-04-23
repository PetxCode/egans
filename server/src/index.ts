import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import sheetsRoutes from './routes/sheetsRoutes';
import memberRoutes from './routes/memberRoutes';
import campaignRoutes from './routes/campaignRoutes';
import analyticsRoutes from './routes/analyticsRoutes';
import { metricsMiddleware, metricsEndpoint, register } from '../src/metric';
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(metricsMiddleware);

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/sheets', sheetsRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/analytics', analyticsRoutes);

// Basic route
app.get('/', (req, res) => {
  res.send('Antigravity Church Connect API is running');
});

// app.get('/metrics', metricsEndpoint);

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
