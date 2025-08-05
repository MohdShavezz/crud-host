import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import userRoutes from './backend/routes/userRoutes.js';
import cors from 'cors';

dotenv.config();
const app = express();
const __dirname = path.resolve();

app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);

app.use(express.static(path.join(__dirname, 'frontend', 'dist')));
app.get('*', (req, res) =>
  res.sendFile(path.join(__dirname, 'frontend', 'dist', 'index.html'))
);

// MongoDB + Server
const PORT = process.env.PORT || 5001;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  })
  .catch((err) => console.log(err));
