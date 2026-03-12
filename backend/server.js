const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');

const app = express();
const PORT = process.env.PORT || 5000;

// ─────────────────────────────
// MIDDLEWARE
// ─────────────────────────────
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());

// ─────────────────────────────
// ROUTES
// ─────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Server is running!',
    endpoints: {
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      profile: 'GET /api/user/profile',
      dashboard: 'GET /api/user/dashboard',
      validate: 'GET /api/user/validate',
    }
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

// ─────────────────────────────
// 404 HANDLER
// ─────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.url} not found.`
  });
});

// ─────────────────────────────
// START SERVER
// ─────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📋 Mode: ${process.env.NODE_ENV}\n`);
});