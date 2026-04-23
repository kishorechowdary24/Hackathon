import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import DashboardLayout from './layouts/DashboardLayout';
import PrivateRoute from './components/PrivateRoute';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import PlayersPage from './pages/PlayersPage';
import PlayerDetailsPage from './pages/PlayerDetailsPage';
import ComparePage from './pages/ComparePage';
import PredictionPage from './pages/PredictionPage';
import LeaderboardPage from './pages/LeaderboardPage';
import InsightsPage from './pages/InsightsPage';

const AppShell = ({ page }) => <DashboardLayout>{page}</DashboardLayout>;

const App = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" /> : <AuthPage />} />
      <Route path="/" element={<PrivateRoute><AppShell page={<DashboardPage />} /></PrivateRoute>} />
      <Route path="/players" element={<PrivateRoute><AppShell page={<PlayersPage />} /></PrivateRoute>} />
      <Route path="/players/:id" element={<PrivateRoute><AppShell page={<PlayerDetailsPage />} /></PrivateRoute>} />
      <Route path="/compare" element={<PrivateRoute><AppShell page={<ComparePage />} /></PrivateRoute>} />
      <Route path="/predictions" element={<PrivateRoute><AppShell page={<PredictionPage />} /></PrivateRoute>} />
      <Route path="/leaderboard" element={<PrivateRoute><AppShell page={<LeaderboardPage />} /></PrivateRoute>} />
      <Route path="/insights" element={<PrivateRoute><AppShell page={<InsightsPage />} /></PrivateRoute>} />
    </Routes>
  );
};

export default App;
