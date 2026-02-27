const express = require('express');
const router = express.Router();
const practiceAreaController = require('../controllers/practiceAreaController');
const { authenticateToken } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');


router.get('/', practiceAreaController.getAllPracticeAreas);
router.get('/slug/:slug', practiceAreaController.getPracticeAreaBySlug);
router.post('/', authenticateToken, upload.single('image'), practiceAreaController.createPracticeArea);
router.put('/:id', authenticateToken, upload.single('image'), practiceAreaController.updatePracticeArea);
router.delete('/:id', authenticateToken, practiceAreaController.deletePracticeArea);

module.exports = router;
