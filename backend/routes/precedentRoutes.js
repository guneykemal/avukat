
const express = require('express');
const router = express.Router();
const precedentController = require('../controllers/precedentController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.get('/', precedentController.getAllPrecedents);
router.post('/', authenticateToken, precedentController.createPrecedent);
router.put('/:id', authenticateToken, precedentController.updatePrecedent);
router.delete('/:id', authenticateToken, precedentController.deletePrecedent);

module.exports = router;
