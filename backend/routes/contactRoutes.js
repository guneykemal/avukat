
const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.post('/contact', contactController.submitContactForm);
// Admin routes
router.get('/admin/messages', authenticateToken, contactController.getMessages);
router.get('/admin/stats', authenticateToken, contactController.getStats);

module.exports = router;
