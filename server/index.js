import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import path from "path";
import UserRouter from './router/User.js';
import ProductRouter from './router/Product.js';
import CartRouter from './router/Cart.js';
import morgan from "morgan";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
dotenv.config();

app.use(morgan("dev"))
// Body parsing
app.use(express.json({ extended: true }));
app.use(express.urlencoded({ extended: true }));

// Enable CORS for your frontend
app.use(cors({
  origin: 'http://localhost:5173', // frontend URL
  credentials: true
}));

const fullPath = path.join(__dirname, 'uploads');

console.log(fullPath, 'this is the full path of upoloads')

app.use('/uploads', express.static(fullPath));
// Routes 
app.use('/user', UserRouter);
app.use('/product', ProductRouter);
app.use('/cart', CartRouter);

// Serve static assets (like images)
// app.use('/assets', express.static(path.join(process.cwd(), 'public/assets'))); // existing static folder

// Serve uploaded product images

// Start server after DB connection
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.mongodb)
  .then(() => app.listen(PORT, () => console.log(`Server is running on port ${PORT}`)))
  .catch(err => console.log(err));
