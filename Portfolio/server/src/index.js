import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { connectDB } from './db.js';
import profileRoute from './routes/profile.js';
import authRoute from './routes/auth.js';

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoute);
app.use('/api/profile', profileRoute);

const PORT = process.env.PORT || 4000;
connectDB(process.env.MONGODB_URI || 'mongodb://localhost:27017/cforslund_portfolio')
  .then(() => {
    app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('DB connection error:', err);
    process.exit(1);
  });
