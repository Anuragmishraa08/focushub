import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import toast from 'react-hot-toast';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { quotes } from '../utils/helpers';

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/dashboard/user');
        setData(res.data);
      } catch {
        toast.error('Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const quote = useMemo(() => quotes[new Date().getDate() % quotes.length], []);

  if (loading) return <div className="text-slate-300">Loading dashboard...</div>;
  if (!data) return <div className="text-rose-300">Unable to load dashboard data.</div>;

  const dailyGoalMinutes = (user?.dailyGoalHours || 4) * 60;
  const percent = Math.min(100, Math.round((data.dailyFocusMinutes / dailyGoalMinutes) * 100));

  const weeklyData = (data.weeklyFocus || []).map((item) => ({
    day: `${item._id.month}/${item._id.day}`,
    minutes: item.total
  }));

  return (
    <div className="space-y-5">
      <div className="card p-5">
        <p className="text-sm text-sky-300">Motivation</p>
        <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">{quote}</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="card p-4"><p className="text-slate-400">Daily Focus</p><p className="text-2xl font-semibold">{data.dailyFocusMinutes} min</p></div>
        <div className="card p-4"><p className="text-slate-400">Current Streak</p><p className="text-2xl font-semibold">{data.user.currentStreak} days</p></div>
        <div className="card p-4"><p className="text-slate-400">Total Sessions</p><p className="text-2xl font-semibold">{data.totalSessions}</p></div>
        <div className="card p-4"><p className="text-slate-400">Total Focus</p><p className="text-2xl font-semibold">{Math.floor(data.user.totalFocusMinutes / 60)}h</p></div>
      </div>

      <div className="card p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-white">Goal Progress</h3>
          <span className="text-sm text-slate-300">{percent}%</span>
        </div>
        <div className="mt-3 h-3 rounded-full bg-slate-800">
          <div className="h-3 rounded-full bg-sky-500 transition-all" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <div className="card p-5">
        <h3 className="text-lg font-semibold text-white">Weekly Focus Graph</h3>
        <div className="mt-4 h-56 sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="minutes" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <Link to="/rooms" className="inline-block rounded-lg bg-sky-500 px-4 py-2 font-semibold text-slate-950 hover:bg-sky-400">Go to Live Rooms</Link>
    </div>
  );
};

export default DashboardPage;
