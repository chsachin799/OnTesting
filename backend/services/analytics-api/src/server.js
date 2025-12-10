// services/analytics-api/src/server.js

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const analyticsRoutes = require('./routes/analytics.routes'); 

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3006;

// Middleware
app.use(cors());
app.use(express.json()); 

// Health Check
app.get('/', (req, res) => {
    res.status(200).send({ service: 'Analytics API', status: 'Operational', version: 'v1.0' });
});

// Main API Routes
app.use('/api/v1/analytics', analyticsRoutes); 

// Start Server
app.listen(PORT, () => {
    console.log(`⚡️ Analytics API is running at http://localhost:${PORT}`);
});