// server.js
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Import Routes
const assetRoutes = require('./routes/assetRoutes');
const aiRoutes = require('./routes/aiRoutes');

// --- MIDDLEWARE ---
app.use(cors()); // Enable CORS for frontend connection
app.use(express.json()); // Body parser for JSON requests

// CRITICAL: Serve the 'public' directory statically so uploaded files are accessible
app.use(express.static(path.join(__dirname, 'public'))); 

// --- DATABASE CONNECTION ---
const MONGO_URI = process.env.MONGO_URI; 

mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected successfully!'))
    .catch(err => console.error('MongoDB connection error:', err));

// --- ROUTES ---
app.use('/api/assets', assetRoutes);
app.use('/api/ai', aiRoutes);
// A simple health check route
app.get('/', (req, res) => res.send('Retail Media Backend is running!'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));