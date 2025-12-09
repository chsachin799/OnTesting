// services/publishing-api/src/server.js

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const publishRoutes = require('./routes/publish.routes'); 

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3005;

// Middleware
app.use(cors());
app.use(express.json()); 

// Health Check
app.get('/', (req, res) => {
    res.status(200).send({ service: 'Publishing API', status: 'Operational', version: 'v1.0' });
});

// Main API Routes
app.use('/api/v1/publish', publishRoutes); 

// Start Server
app.listen(PORT, () => {
    console.log(`⚡️ Publishing API is running at http://localhost:${PORT}`);
});