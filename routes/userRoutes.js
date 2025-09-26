const express = require('express');
const router = express.Router();
const { getDashboardData } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// This route is protected. You must be logged in to access it.
router.get('/dashboard', protect, getDashboardData);

module.exports = router;