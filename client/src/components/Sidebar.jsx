import { Link, useLocation } from 'react-router-dom';

const links = [
  ['Dashboard', '/'],
  ['Players', '/players'],
  ['Comparison', '/compare'],
  ['Predictions', '/predictions'],
  ['Leaderboard', '/leaderboard'],
  ['AI Insight', '/insights']
];

const Sidebar = ({ open }) => {
  const { pathname } = useLocation();

  return (
    <aside
      className={`fixed z-30 h-full w-64 border-r border-slate-800 bg-slate-950 p-6 transition-transform lg:static lg:translate-x-0 ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="mb-8 rounded-xl bg-brand-gradient p-3 text-center font-bold">Talent Scout AI</div>
      <nav className="space-y-2">
        {links.map(([label, href]) => (
          <Link
            key={href}
            to={href}
            className={`block rounded-lg px-3 py-2 text-sm ${
              pathname === href ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-900'
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
