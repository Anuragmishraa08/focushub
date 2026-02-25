import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-700/70 bg-gradient-to-br from-slate-900 to-slate-950 p-5 shadow-glow sm:p-8">
      <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl" />
      <div className="relative">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-sky-300">Virtual Study Room App</p>
        <h1 className="max-w-2xl text-3xl font-bold text-white sm:text-4xl md:text-5xl">Focus with others. Track progress. Compete with purpose.</h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Join live study rooms, run synchronized Pomodoro cycles, and climb daily/weekly/monthly leaderboards.
        </p>
        <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
          <Link to="/auth" className="rounded-xl bg-sky-500 px-5 py-3 text-center font-semibold text-slate-950 hover:bg-sky-400">Get Started</Link>
          <Link to="/rooms" className="rounded-xl border border-slate-600 px-5 py-3 text-center font-semibold text-slate-200 hover:bg-slate-800">Explore Rooms</Link>
        </div>
      </div>
    </section>
  );
};

export default LandingPage;
