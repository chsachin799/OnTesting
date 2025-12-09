// services/rendering-api/src/server.js

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const renderRoutes = require('./routes/render.routes'); // <-- Keep this one import only

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3004;

// Middleware 
app.use(cors());
app.use(express.json({ limit: '50mb' })); 

// Main API Routes: Register the router middleware here
app.use('/api/v1/render', renderRoutes); // <-- Keep this registration line

// Health Check
app.get('/', (req, res) => {
    res.status(200).send({ service: 'Rendering API', status: 'Operational', version: 'v1.0' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`⚡️ Rendering API is running at http://localhost:${PORT}`);
});