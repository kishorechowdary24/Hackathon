const router = require('express').Router();
const {
  createPlayer,
  getPlayers,
  getPlayerById,
  comparePlayers,
  getLeaderboard
} = require('../controllers/playerController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.use(protect);
router.get('/', getPlayers);
router.post('/', authorizeRoles('Admin', 'Coach'), createPlayer);
router.get('/leaderboard/all', getLeaderboard);
router.get('/:id', getPlayerById);
router.post('/compare/matchup', comparePlayers);

module.exports = router;
