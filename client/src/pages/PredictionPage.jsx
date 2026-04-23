import { useEffect, useState } from 'react';
import API from '../services/api';

const PredictionPage = () => {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    API.get('/players').then((res) => setPlayers(res.data));
  }, []);

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {players.map((p) => (
        <div key={p._id} className="card p-5">
          <h3 className="text-lg font-semibold">{p.name}</h3>
          <p className="text-slate-400">Current Score: {p.performanceScore}</p>
          <p className="mt-2">Predicted next match: <span className="text-blue-400">{p.nextMatchPrediction}</span></p>
          <p>Trend: <span className={p.trend === 'Improving' ? 'text-green-400' : 'text-red-400'}>{p.trend}</span></p>
        </div>
      ))}
    </div>
  );
};

export default PredictionPage;
