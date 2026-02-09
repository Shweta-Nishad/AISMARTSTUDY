import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors' ;
import path from 'path';
import connectDB from './config/db.js';
import { fileURLToPath } from 'url';
import errorHandler from './middleware/errorHandler.js';

// ES6 module __dirname alternative
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Initiatize Express app
const app = express();

//Connect to MongoDB
connectDB();

//Middleware to handle JSON requests and CORS
app.use(
    cors({
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true,
    })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Static folder for uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
    
//Routes
import authRoutes from './routes/authRoutes.js';
import db from './config/db.js';
import documentRoutes from './routes/documents.js';
import flashcardRoutes from './routes/flashcards.js';
import quizRoutes from './routes/quizzes.js';

app.use('/api/auth', authRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/flashcards', flashcardRoutes);
app.use('/api/quizzes', quizRoutes);
app.use(errorHandler);

//404 handler
app.use((req, res) => {
    res.status(404).json({ 
        success: false,
        message: 'Route not found' ,
        statusCode: 404
    });
});

//start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} on port ${PORT}`);
});

process.on('unhandledRejection', (err) => {
    console.error(`Error: ${err.message}`);
;    process.exit(1);
});