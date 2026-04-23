import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const initialForm = { name: '', sport: '', matches: 0, recentForm: 70, fitness: 70, experience: 70, consistency: 70 };

const PlayersPage = () => {
  const [players, setPlayers] = useState([]);
  const [search, setSearch] = useState('');
  const [sport, setSport] = useState('');
  const [form, setForm] = useState(initialForm);
  const { user } = useAuth();

  const fetchPlayers = async () => {
    const { data } = await API.get('/players', { params: { search, sport } });
    setPlayers(data);
  };

  useEffect(() => { fetchPlayers(); }, [search, sport]);

  const addPlayer = async (e) => {
    e.preventDefault();
    try {
      await API.post('/players', form);
      toast.success('Player added');
      setForm(initialForm);
      fetchPlayers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add');
    }
  };

  return (
    <div className="space-y-6">
      <div className="card p-4">
        <div className="grid gap-3 md:grid-cols-2">
          <input placeholder="Search players" className="rounded bg-slate-800 p-2" value={search} onChange={(e) => setSearch(e.target.value)} />
          <input placeholder="Filter by sport" className="rounded bg-slate-800 p-2" value={sport} onChange={(e) => setSport(e.target.value)} />
        </div>
      </div>

      {(user?.role === 'Admin' || user?.role === 'Coach') && (
        <form onSubmit={addPlayer} className="card grid gap-3 p-4 md:grid-cols-4">
          {Object.keys(initialForm).map((key) => (
            <input
              key={key}
              required={key === 'name' || key === 'sport'}
              type={['name', 'sport'].includes(key) ? 'text' : 'number'}
              className="rounded bg-slate-800 p-2"
              placeholder={key}
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: ['name', 'sport'].includes(key) ? e.target.value : Number(e.target.value) })}
            />
          ))}
          <button className="rounded bg-brand-gradient px-4 py-2 md:col-span-4">Add Player</button>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {players.map((p) => (
          <Link key={p._id} to={`/players/${p._id}`} className="card p-4 hover:border-blue-500">
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <p className="text-slate-400">{p.sport}</p>
            <p className="mt-2 text-sm">Score: <span className="text-blue-400">{p.performanceScore}</span></p>
            <p className="text-sm">Trend: <span className="text-purple-400">{p.trend}</span></p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PlayersPage;
