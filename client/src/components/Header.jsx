import { FiMenu } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Header = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-slate-950/90 p-4 backdrop-blur">
      <button onClick={toggleSidebar} className="rounded-lg border border-slate-700 p-2 lg:hidden">
        <FiMenu />
      </button>
      <div className="text-sm text-slate-300">Welcome, {user?.name}</div>
      <button onClick={logout} className="rounded-lg bg-brand-gradient px-4 py-2 text-sm font-semibold">
        Logout
      </button>
    </header>
  );
};

export default Header;
