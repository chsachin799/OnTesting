// services/ai-core/src/server.js

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const aiRoutes = require('./routes/ai.routes'); 

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3003;

// Middleware
app.use(cors());
app.use(express.json()); 

// Health Check
app.get('/', (req, res) => {
    res.status(200).send({ service: 'AI Core API', status: 'Operational', version: 'v1.0' });
});

// Main API Routes
app.use('/api/v1/ai', aiRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`⚡️ AI Core API is running at http://localhost:${PORT}`);
});