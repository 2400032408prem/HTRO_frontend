import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LogoutModal from './components/LogoutModal';
import Dashboard from './pages/Dashboard';
import FeedbackHistory from './components/FeedbackHistory';
import { useDashboard } from './hooks/useDashboard';
import './styles/globals.css';

export default function App() {
  const [userId, setUserId] = useState('u1');
  const [activePage, setActivePage] = useState('dashboard');
  const [logoutOpen, setLogoutOpen] = useState(false);

  const { data } = useDashboard(userId);
  const user = data?.dashboard?.user || {};
  const usage = data?.dashboard?.usage;

  function renderPage() {
    switch (activePage) {
      case 'dashboard': return <Dashboard userId={userId} />;
      case 'feedback-history': return <FeedbackHistory />;
      default:
        return (
          <div className="coming-soon">
            <span>🚧</span>
            <p>This page is coming soon.</p>
          </div>
        );
    }
  }

  return (
    <>
      <div className="app-layout">
        <Sidebar
          activePage={activePage}
          onNavigate={setActivePage}
          usage={usage}
        />
        <div className="app-main">
          <Header
            title={
              activePage === 'dashboard' ? 'Dashboard' :
              activePage === 'feedback-history' ? 'Feedback History' : 'Dashboard'
            }
            user={user}
            currentUserId={userId}
            onSwitchUser={setUserId}
            onLogout={() => setLogoutOpen(true)}
          />
          <main className="app-content page-fade" key={activePage + userId}>{renderPage()}</main>
        </div>
      </div>

      <LogoutModal
        open={logoutOpen}
        onCancel={() => setLogoutOpen(false)}
        onConfirm={() => setLogoutOpen(false)}
      />

      <style>{`
        .app-layout { display: flex; min-height: 100vh; }
        .app-main {
          margin-left: var(--sidebar-width);
          flex: 1; display: flex; flex-direction: column; min-height: 100vh;
        }
        .app-content { padding: 28px 24px; flex: 1; }
        .coming-soon {
          display: flex; flex-direction: column; align-items: center;
          justify-content: center; gap: 10px; padding: 80px 24px;
          color: var(--color-text-muted); font-size: 14px;
        }
        .coming-soon span { font-size: 32px; }
        @media (max-width: 768px) { .app-main { margin-left: 0; } }
      `}</style>
    </>
  );
}
