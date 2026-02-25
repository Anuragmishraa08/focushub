import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navClass = ({ isActive }) =>
  `px-3 py-2 rounded-lg text-sm transition ${isActive ? 'bg-sky-500/30 text-sky-200' : 'text-slate-300 hover:bg-slate-800'}`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl font-semibold text-sky-300" onClick={closeMenu}>FocusHub</Link>
          <button
            type="button"
            className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 md:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            Menu
          </button>
        </div>

        <nav className={`${isOpen ? 'mt-3 flex' : 'hidden'} flex-col gap-2 md:mt-0 md:flex md:flex-row md:items-center`}>
          {user && (
            <>
              <NavLink to="/dashboard" className={navClass} onClick={closeMenu}>Dashboard</NavLink>
              <NavLink to="/rooms" className={navClass} onClick={closeMenu}>Rooms</NavLink>
              <NavLink to="/leaderboard" className={navClass} onClick={closeMenu}>Leaderboard</NavLink>
              {user.role === 'admin' && <NavLink to="/admin" className={navClass} onClick={closeMenu}>Admin</NavLink>}
              <button
                onClick={() => {
                  logout();
                  closeMenu();
                  navigate('/');
                }}
                className="rounded-lg bg-rose-500/20 px-3 py-2 text-left text-sm text-rose-300 hover:bg-rose-500/30"
              >
                Logout
              </button>
            </>
          )}
          {!user && <NavLink to="/auth" className={navClass} onClick={closeMenu}>Login</NavLink>}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
