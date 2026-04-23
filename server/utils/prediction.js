const calcPerformanceScore = (player) => {
  const score =
    player.recentForm * 0.4 +
    player.fitness * 0.2 +
    player.experience * 0.2 +
    player.consistency * 0.2;

  return Number(score.toFixed(2));
};

const getTrend = (player) => {
  if (player.recentForm >= player.consistency) return 'Improving';
  return 'Declining';
};

const predictNextMatch = (player) => {
  const score = calcPerformanceScore(player);
  const trendFactor = getTrend(player) === 'Improving' ? 1.05 : 0.95;
  return Number(Math.min(100, score * trendFactor).toFixed(2));
};

module.exports = {
  calcPerformanceScore,
  getTrend,
  predictNextMatch
};
