const Player = require('../models/Player');
const { calcPerformanceScore, predictNextMatch, getTrend } = require('../utils/prediction');

const enrichPlayer = (playerDoc) => {
  const player = playerDoc.toObject ? playerDoc.toObject() : playerDoc;
  return {
    ...player,
    performanceScore: calcPerformanceScore(player),
    nextMatchPrediction: predictNextMatch(player),
    trend: getTrend(player)
  };
};

exports.createPlayer = async (req, res) => {
  try {
    const player = await Player.create(req.body);
    return res.status(201).json(enrichPlayer(player));
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getPlayers = async (req, res) => {
  try {
    const { search = '', sport = '' } = req.query;
    const query = {
      name: { $regex: search, $options: 'i' }
    };

    if (sport) query.sport = sport;

    const players = await Player.find(query).sort({ createdAt: -1 });
    return res.json(players.map(enrichPlayer));
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getPlayerById = async (req, res) => {
  try {
    const player = await Player.findById(req.params.id);
    if (!player) return res.status(404).json({ message: 'Player not found' });
    return res.json(enrichPlayer(player));
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.comparePlayers = async (req, res) => {
  try {
    const { playerAId, playerBId } = req.body;
    const [playerA, playerB] = await Promise.all([Player.findById(playerAId), Player.findById(playerBId)]);

    if (!playerA || !playerB) {
      return res.status(404).json({ message: 'One or both players not found' });
    }

    return res.json({
      playerA: enrichPlayer(playerA),
      playerB: enrichPlayer(playerB)
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getLeaderboard = async (_req, res) => {
  try {
    const players = await Player.find();
    const ranked = players
      .map(enrichPlayer)
      .sort((a, b) => b.performanceScore - a.performanceScore)
      .map((player, index) => ({ rank: index + 1, ...player }));

    return res.json(ranked);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
