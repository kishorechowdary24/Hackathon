const Player = require('../models/Player');
const { calcPerformanceScore } = require('../utils/prediction');

exports.getDashboard = async (_req, res) => {
  try {
    const players = await Player.find();
    const totalPlayers = players.length;

    const withScores = players.map((p) => ({ ...p.toObject(), score: calcPerformanceScore(p) }));
    const topPerformer = withScores.sort((a, b) => b.score - a.score)[0] || null;
    const averagePerformanceScore = totalPlayers
      ? Number((withScores.reduce((sum, p) => sum + p.score, 0) / totalPlayers).toFixed(2))
      : 0;

    const recentActivity = players
      .sort((a, b) => b.updatedAt - a.updatedAt)
      .slice(0, 5)
      .map((p) => ({
        player: p.name,
        activity: p.activity?.[p.activity.length - 1] || 'Updated profile'
      }));

    res.json({ totalPlayers, topPerformer, averagePerformanceScore, recentActivity });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
