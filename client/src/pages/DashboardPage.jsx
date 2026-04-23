import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import API from '../services/api';
import StatCard from '../components/StatCard';
import LoadingSpinner from '../components/LoadingSpinner';

const DashboardPage = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get('/dashboard').then((res) => setData(res.data));
  }, []);

  if (!data) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Players" value={data.totalPlayers} />
        <StatCard title="Top Performer" value={data.topPerformer?.name || 'N/A'} subtitle={`Score: ${data.topPerformer?.score || 0}`} />
        <StatCard title="Avg Performance" value={data.averagePerformanceScore} />
        <StatCard title="Recent Activity" value={data.recentActivity.length} />
      </div>
      <div className="card p-5">
        <h3 className="mb-4 text-lg font-semibold">Recent Activity Feed</h3>
        <ul className="mb-8 space-y-2 text-sm text-slate-300">
          {data.recentActivity.map((a, i) => (
            <li key={i} className="rounded bg-slate-800/50 p-2">{a.player}: {a.activity}</li>
          ))}
        </ul>
        <div className="h-72">
          <ResponsiveContainer>
            <BarChart data={data.recentActivity.map((a, i) => ({ name: a.player, value: (i + 1) * 10 }))}>
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="value" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
