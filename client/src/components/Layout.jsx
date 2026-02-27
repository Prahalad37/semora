import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NoticeBoard from './NoticeBoard';

export default function Layout({ departments }) {
  const location = useLocation();
  const { user, logout } = useAuth();

  const roleBadgeColor = {
    admin: 'bg-amber-500/20 text-amber-700',
    parent: 'bg-emerald-500/20 text-emerald-700',
    student: 'bg-blue-500/20 text-blue-700',
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-slate-800 text-white flex flex-col">
        <div className="p-4 border-b border-slate-700">
          <Link to="/" className="text-xl font-bold">Semora</Link>
        </div>
        <nav className="p-2 flex-1">
          <Link
            to="/"
            className={`block px-4 py-2 rounded mb-1 ${location.pathname === '/' ? 'bg-slate-600' : 'hover:bg-slate-700'}`}
          >
            Dashboard
          </Link>
          {departments.map((d) => (
            <Link
              key={d.path}
              to={`/${d.path}`}
              className={`block px-4 py-2 rounded mb-1 ${location.pathname === `/${d.path}` ? 'bg-slate-600' : 'hover:bg-slate-700'}`}
            >
              {d.name}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-700 space-y-2">
          {user && (
            <>
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${roleBadgeColor[user.role] || 'bg-slate-600'}`}
                >
                  {user.role}
                </span>
                <span className="text-slate-300 text-sm truncate" title={user.email}>
                  {user.name}
                </span>
              </div>
              <button
                onClick={logout}
                className="w-full py-2 px-4 rounded bg-slate-600 hover:bg-slate-500 text-sm font-medium"
              >
                Logout
              </button>
            </>
          )}
          {!user && (
            <Link
              to="/login"
              className="block w-full py-2 px-4 rounded bg-slate-600 hover:bg-slate-500 text-center text-sm font-medium"
            >
              Login
            </Link>
          )}
        </div>
      </aside>
      <main className="flex-1 overflow-auto flex flex-col">
        <NoticeBoard />
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
