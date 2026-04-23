import { useEffect, useState } from 'react';
import API from '../services/api';

const LeaderboardPage = () => {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    API.get('/players/leaderboard/all').then((res) => setRows(res.data));
  }, []);

  return (
    <div className="card p-5">
      <h2 className="mb-4 text-xl font-semibold">Leaderboard</h2>
      <table className="w-full text-left">
        <thead><tr className="text-slate-400"><th>Rank</th><th>Player</th><th>Sport</th><th>Score</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r._id} className="border-t border-slate-800">
              <td className="py-2">#{r.rank}</td><td>{r.name}</td><td>{r.sport}</td><td className="text-blue-400">{r.performanceScore}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeaderboardPage;
