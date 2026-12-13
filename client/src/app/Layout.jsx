import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';
import { useTheme } from './ThemeContext.jsx';

const roleName = { student: 'Student', recruiter: 'Recruiter', placement_officer: 'Placement officer' };

export default function Layout() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  async function signOut() { await logout(); navigate('/'); }
  return <div className="min-h-screen bg-[#f6f8fc] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90"><div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
      <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-indigo-600 text-lg font-black text-white">P</span><span className="text-xl font-bold tracking-tight">PlaceMate</span></Link>
      <nav className="flex items-center gap-2 sm:gap-4"><button type="button" className="button-quiet" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={theme === 'dark'} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>{theme === 'dark' ? '☀️' : '🌙'}<span className="hidden sm:inline">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span></button>{user ? <>
        <NavLink className="nav-link" to="/dashboard">Overview</NavLink><NavLink className="nav-link" to="/drives">{user.role === 'student' ? 'Find drives' : 'Job drives'}</NavLink>
        {user.role !== 'placement_officer' && <NavLink className="nav-link hidden sm:block" to="/profile">Profile</NavLink>}
        <div className="ml-1 hidden border-l border-slate-200 pl-4 sm:block"><div className="text-sm font-semibold leading-5">{user.name}</div><div className="text-xs text-slate-500">{roleName[user.role]}</div></div>
        <button className="button-quiet ml-1" onClick={signOut}>Sign out</button>
      </> : <><Link className="nav-link hidden sm:block" to="/login">Sign in</Link><Link className="button-primary" to="/register">Get started</Link></>}</nav>
    </div></header>
    <Outlet />
    <footer className="border-t border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8"><span>PlaceMate · Campus placement management</span><span>One place for every next step.</span></div></footer>
  </div>;
}
