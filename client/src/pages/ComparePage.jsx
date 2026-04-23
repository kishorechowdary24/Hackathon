import { useEffect, useState } from 'react';
import API from '../services/api';

const ComparePage = () => {
  const [players, setPlayers] = useState([]);
  const [selection, setSelection] = useState({ a: '', b: '' });
  const [result, setResult] = useState(null);

  useEffect(() => {
    API.get('/players').then((res) => setPlayers(res.data));
  }, []);

  const compare = async () => {
    const { data } = await API.post('/players/compare/matchup', { playerAId: selection.a, playerBId: selection.b });
    setResult(data);
  };

  const metrics = ['recentForm', 'fitness', 'experience', 'consistency', 'performanceScore'];

  return (
    <div className="card p-5">
      <h2 className="mb-4 text-xl font-semibold">Player Comparison</h2>
      <div className="grid gap-3 md:grid-cols-3">
        <select className="rounded bg-slate-800 p-2" onChange={(e) => setSelection({ ...selection, a: e.target.value })}>
          <option value="">Select Player A</option>{players.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
        </select>
        <select className="rounded bg-slate-800 p-2" onChange={(e) => setSelection({ ...selection, b: e.target.value })}>
          <option value="">Select Player B</option>{players.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
        </select>
        <button onClick={compare} className="rounded bg-brand-gradient p-2">Compare</button>
      </div>

      {result && (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left">
            <thead><tr className="text-slate-400"><th>Metric</th><th>{result.playerA.name}</th><th>{result.playerB.name}</th></tr></thead>
            <tbody>
              {metrics.map((m) => {
                const a = result.playerA[m];
                const b = result.playerB[m];
                return (
                  <tr key={m} className="border-t border-slate-800">
                    <td className="py-2 capitalize">{m}</td>
                    <td className={`py-2 ${a > b ? 'text-green-400' : ''}`}>{a}</td>
                    <td className={`py-2 ${b > a ? 'text-green-400' : ''}`}>{b}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ComparePage;
