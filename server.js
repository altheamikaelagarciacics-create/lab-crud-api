require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/db');
const studentRoutes = require('./routes/studentRoutes'); 

const app = express();
app.use(express.json());
app.use(cors());

// health endpoint
app.get('/api/health', (req, res) => {
  const dbStatus = db && db.threadId ? 'connected' : 'initialized';
  res.json({ status: 'ok', db: dbStatus, time: new Date().toISOString() });
});

// student routes
app.use('/api', studentRoutes); // ✅ use router

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));



// after app.use(express.json());
const courseRoutes = require('./routes/courseRoutes');
app.use('/api', courseRoutes);

