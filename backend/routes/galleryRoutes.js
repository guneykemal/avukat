const express = require('express');
const router = express.Router();
const galleryController = require('../controllers/galleryController');
const { authenticateToken } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

// Public route
router.get('/', galleryController.getAllPhotos);

// Protected routes (Admin only)
router.post('/', authenticateToken, upload.single('image'), galleryController.addPhoto);
router.delete('/:id', authenticateToken, galleryController.deletePhoto);

module.exports = router;
