import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/client';

const AdminPage = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/dashboard/admin');
        setStats(data);
      } catch {
        toast.error('Failed to load admin stats');
      }
    };
    load();
  }, []);

  if (!stats) return <div className="text-slate-300">Loading admin data...</div>;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <div className="card p-5"><p className="text-slate-400">Total Users</p><p className="text-2xl font-semibold sm:text-3xl">{stats.totalUsers}</p></div>
      <div className="card p-5"><p className="text-slate-400">Active Rooms</p><p className="text-2xl font-semibold sm:text-3xl">{stats.activeRooms}</p></div>
      <div className="card p-5"><p className="text-slate-400">Daily Active Users</p><p className="text-2xl font-semibold sm:text-3xl">{stats.dailyActiveUsers}</p></div>
      <div className="card p-5"><p className="text-slate-400">Focus Hours</p><p className="text-2xl font-semibold sm:text-3xl">{stats.totalFocusHours}</p></div>
    </div>
  );
};

export default AdminPage;
