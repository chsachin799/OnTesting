// services/validation-api/src/server.js

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const validationRoutes = require('./routes/validation.routes'); // Will create this next

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json()); // Essential for receiving the large canvas state JSON

// Health Check
app.get('/', (req, res) => {
    res.status(200).send({ service: 'Validation API', status: 'Operational', version: 'v1.0' });
});

// Main API Routes
app.use('/api/v1/validation/compliance', validationRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`⚡️ Validation API is running at http://localhost:${PORT}`);
});