const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
const cors = require('cors');
const PORT = process.env.PORT || 3001;
const projectRoutes = require('./routes/project.routes');
const assetRoutes = require('./routes/asset.routes'); // <-- New Import
const aiRoutes = require('./routes/ai.routes');
const connectDB = require('./db');
// NOTE: DB connection needed here later
app.use(cors());
app.use(express.json());
app.use('/api/v1/projects', projectRoutes);
app.use('/api/v1/assets', assetRoutes); // <-- New Registration
app.use('/api/v1/ai', aiRoutes);
app.get('/', (req, res) => res.send('Project API Operational on port ' + PORT));
// Add actual routes here later
connectDB();
app.listen(PORT, () => console.log(`[PROJECT] Listening on http://localhost:${PORT}`));