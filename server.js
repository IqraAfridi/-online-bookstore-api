const express    = require('express');
const mongoose   = require('mongoose');
const bodyParser = require('body-parser');
require('dotenv').config();

const bookRoutes = require('./routes/books');

const app = express();

// ── Middleware: parse JSON ──────────────────────────────────────
app.use(bodyParser.json());

// ── Middleware: request logger ──────────────────────────────────
app.use((req, res, next) => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.originalUrl}`);
  next();
});

// ── Routes ──────────────────────────────────────────────────────
app.use('/api/books', bookRoutes);

// ── 404 handler for unknown routes ─────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.originalUrl} not found` });
});

// ── Global error handler ────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error', details: err.message });
});

// ── Connect to MongoDB and start server ─────────────────────────
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });