
const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.get('/', postController.getAllPosts);
router.post('/', authenticateToken, postController.createPost); // Protected
router.put('/:id', authenticateToken, postController.updatePost); // Protected
router.delete('/:id', authenticateToken, postController.deletePost); // Protected

module.exports = router;
