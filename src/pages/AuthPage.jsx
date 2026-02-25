import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const initial = { name: '', email: '', password: '', dailyGoalHours: 4 };

const AuthPage = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isRegister) {
        await register(form);
        toast.success('Account created');
      } else {
        await login({ email: form.email, password: form.password });
        toast.success('Welcome back');
      }
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md card p-4 sm:p-6">
      <h2 className="text-xl font-semibold text-white sm:text-2xl">{isRegister ? 'Create your account' : 'Sign in to FocusHub'}</h2>
      <form className="mt-5 space-y-3" onSubmit={submit}>
        {isRegister && (
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            required
          />
        )}
        <input
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          required
        />
        <input
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
          required
        />
        {isRegister && (
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2"
            type="number"
            min="1"
            max="16"
            placeholder="Daily goal (hours)"
            value={form.dailyGoalHours}
            onChange={(e) => setForm((p) => ({ ...p, dailyGoalHours: Number(e.target.value) }))}
            required
          />
        )}
        <button disabled={loading} className="w-full rounded-lg bg-sky-500 px-4 py-2 font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-60">
          {loading ? 'Please wait...' : isRegister ? 'Register' : 'Login'}
        </button>
      </form>
      <button className="mt-4 text-sm text-sky-300" onClick={() => setIsRegister((p) => !p)}>
        {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
      </button>
    </div>
  );
};

export default AuthPage;
