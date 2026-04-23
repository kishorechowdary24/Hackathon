import { useState } from 'react';
import API from '../services/api';

const InsightsPage = () => {
  const [query, setQuery] = useState('Who is likely to dominate upcoming matches?');
  const [reply, setReply] = useState('Ask the AI insight assistant about players.');

  const ask = async () => {
    const { data } = await API.post('/chat', { query });
    setReply(data.reply);
  };

  return (
    <div className="card max-w-3xl p-6">
      <h2 className="mb-4 text-xl font-semibold">AI Insight Chatbot</h2>
      <textarea className="mb-3 w-full rounded bg-slate-800 p-3" rows="4" value={query} onChange={(e) => setQuery(e.target.value)} />
      <button className="rounded bg-brand-gradient px-4 py-2" onClick={ask}>Get Insight</button>
      <p className="mt-4 rounded bg-slate-800/60 p-4 text-slate-200">{reply}</p>
    </div>
  );
};

export default InsightsPage;
