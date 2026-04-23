const router = require('express').Router();
const { chatInsight } = require('../controllers/chatController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, chatInsight);

module.exports = router;
