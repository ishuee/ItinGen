import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import routes from './routes/MainRoutes.js';  // ← .js extension required in ESM

const app = express();

app.use(cors({
  origin: "https://itingen.vercel.app"  // replace with your actual Vercel URL
}));
app.use(express.json());

app.use('/mainpage', routes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});