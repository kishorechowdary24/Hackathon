import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import API from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const PlayerDetailsPage = () => {
  const { id } = useParams();
  const [player, setPlayer] = useState(null);

  useEffect(() => {
    API.get(`/players/${id}`).then((res) => setPlayer(res.data));
  }, [id]);

  if (!player) return <LoadingSpinner />;

  const trendData = [
    { label: 'Recent Form', value: player.recentForm },
    { label: 'Fitness', value: player.fitness },
    { label: 'Experience', value: player.experience },
    { label: 'Consistency', value: player.consistency },
    { label: 'Prediction', value: player.nextMatchPrediction }
  ];

  return (
    <div className="space-y-4">
      <div className="card p-5">
        <h1 className="text-2xl font-bold">{player.name}</h1>
        <p className="text-slate-400">{player.sport} • Matches: {player.matches}</p>
        <p className="mt-2">Predicted next match: <span className="text-blue-400">{player.nextMatchPrediction}</span></p>
      </div>
      <div className="card h-80 p-5">
        <ResponsiveContainer>
          <LineChart data={trendData}>
            <XAxis dataKey="label" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" domain={[0, 100]} />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PlayerDetailsPage;
