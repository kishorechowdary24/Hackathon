const Player = require('../models/Player');
const { calcPerformanceScore, getTrend } = require('../utils/prediction');

exports.chatInsight = async (req, res) => {
  try {
    const { query } = req.body;
    const players = await Player.find();

    if (!players.length) {
      return res.json({ reply: 'No players available yet. Add players to generate insights.' });
    }

    const topPlayer = players
      .map((p) => ({ name: p.name, score: calcPerformanceScore(p), trend: getTrend(p) }))
      .sort((a, b) => b.score - a.score)[0];

    const reply = `Insight: ${topPlayer.name} currently leads with a score of ${topPlayer.score}. Trend: ${topPlayer.trend}. You asked: "${query}".`;
    return res.json({ reply });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
