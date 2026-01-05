import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./server/DB/databaseConfigs.js";
const app = express();

import { fileURLToPath } from 'url';
import path from 'path';
import authRoutes from './server/routes/user.routes.js';
import categoryRoutes from './server/routes/categoryRoutes.js';
import productVariableRoutes from './server/routes/ProductVariableRoutes.js';
import ProductRoutes from './server/routes/productRoutes.js';
import OrderRoutes from './server/routes/OrderRoutes.js';
import { uploadSingle } from './server/middleware/uploadSingle.js';


const PORT = process.env.PORT || 5000;

dotenv.config();
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:5173',

];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);

// Derive __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static files from the uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use(express.json()); 
app.use(cookieParser());

// Upload route
app.post('/upload', uploadSingle, (req, res) => {
  res.json({ file: req.file ? req.file.path : null });
});


app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/product-variables', productVariableRoutes);
app.use('/api/products', ProductRoutes);
app.use('/api/orders', OrderRoutes);

app.get("/", (req, res) => {
  res.send("Hello to online API");
});
app.listen(PORT, () => {
  connectDB();
  console.log(`Server Running on port ${PORT}`);
});
