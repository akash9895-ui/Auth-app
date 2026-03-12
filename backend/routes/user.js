const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const authenticateToken = require('../middleware/auth');

// Protect ALL routes in this file
router.use(authenticateToken);

// ─────────────────────────────
// GET PROFILE - GET /api/user/profile
// ─────────────────────────────
router.get('/profile', async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      'SELECT id, name, email, created_at FROM users WHERE id = $1',
      [userId]
    );

    if (!result.rows[0]) {
      return res.status(404).json({
        success: false,
        message: 'User not found.'
      });
    }

    res.json({
      success: true,
      user: result.rows[0]
    });

  } catch (error) {
    console.error('Profile error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Something went wrong.'
    });
  }
});

// ─────────────────────────────
// GET DASHBOARD - GET /api/user/dashboard
// ─────────────────────────────
router.get('/dashboard', async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      'SELECT id, name, email, created_at FROM users WHERE id = $1',
      [userId]
    );

    const user = result.rows[0];

    const daysSinceJoined = Math.floor(
      (new Date() - new Date(user.created_at)) / (1000 * 60 * 60 * 24)
    );

    res.json({
      success: true,
      dashboard: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          memberSince: user.created_at,
          daysSinceJoined
        },
        stats: {
          accountStatus: 'Active',
          lastLogin: new Date().toISOString(),
        },
        recentActivity: [
          { id: 1, action: 'Logged in', time: new Date().toISOString() },
          { id: 2, action: 'Profile viewed', time: new Date(Date.now() - 3600000).toISOString() },
          { id: 3, action: 'Account created', time: user.created_at }
        ]
      }
    });

  } catch (error) {
    console.error('Dashboard error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Something went wrong.'
    });
  }
});

// ─────────────────────────────
// VALIDATE TOKEN - GET /api/user/validate
// ─────────────────────────────
router.get('/validate', (req, res) => {
  res.json({
    success: true,
    message: 'Token is valid.',
    user: req.user
  });
});

module.exports = router;