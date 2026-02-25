import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/client';

const tabs = ['daily', 'weekly', 'monthly'];

const LeaderboardPage = () => {
  const [range, setRange] = useState('daily');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/leaderboard/${range}`);
        setRows(data.leaderboard);
      } catch {
        toast.error('Failed to load leaderboard');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [range]);

  return (
    <div className="card p-5">
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setRange(tab)}
            className={`rounded-lg px-3 py-2 text-xs uppercase tracking-wide sm:text-sm ${range === tab ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-200'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="mt-4 text-slate-300">Loading leaderboard...</p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-[520px] w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-700 text-slate-400">
                <th className="p-2">Rank</th>
                <th className="p-2">Name</th>
                <th className="p-2">Focus Hours</th>
                <th className="p-2">Streak</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.userId} className="border-b border-slate-800">
                  <td className="p-2">#{row.rank}</td>
                  <td className="p-2">{row.name}</td>
                  <td className="p-2">{row.focusHours}h</td>
                  <td className="p-2">{row.streak} days</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default LeaderboardPage;
