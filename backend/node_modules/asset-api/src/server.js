// services/asset-api/src/server.js

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const assetRoutes = require('./routes/asset.routes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware Setup
app.use(cors()); // Allow cross-origin requests from the frontend
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// Global Health Check
app.get('/', (req, res) => {
    res.status(200).send({ service: 'Asset API', status: 'Operational', version: 'v1.0' });
});

// Main API Routes
app.use('/api/v1/assets', assetRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`⚡️ Asset API is running at http://localhost:${PORT}`);
    console.log(`Cloud Name: ${process.env.CLOUDINARY_CLOUD_NAME}`);
});