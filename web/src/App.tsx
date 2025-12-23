import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import MandirsPage from './pages/MandirsPage';
import EventsPage from './pages/EventsPage';
import DonationsPage from './pages/DonationsPage';
import ProfilePage from './pages/ProfilePage';
import Layout from './components/Layout';

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <Routes>
      <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to="/" />} />
      <Route
        path="/"
        element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}
      >
        <Route index element={<HomePage />} />
        <Route path="mandirs" element={<MandirsPage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="donations" element={<DonationsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}

export default App;

