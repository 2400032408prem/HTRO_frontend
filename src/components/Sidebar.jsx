import { useState } from 'react';
import { Icons } from './Icons';
import FeedbackDrawer from './FeedbackDrawer';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: 'Dashboard' },
  { key: 'insights', label: 'Call Insights', icon: 'Phone' },
  { key: 'kb', label: 'Knowledge Base', icon: 'File', info: true },
  { key: 'prompts', label: 'Prompts', icon: 'Chat', info: true },
  { key: 'boxy', label: 'Boxy Controls', icon: 'Globe', info: true },
];

export default function Sidebar({ activePage, onNavigate, usage }) {
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const usedPct = usage?.kb_files?.percentage ?? 0;
  const usedCount = usage?.kb_files?.used ?? 0;
  const limitCount = usage?.kb_files?.limit ?? 1000;

  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-logo">Hintro</div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ key, label, icon, info }) => {
            const Icon = Icons[icon];
            return (
              <button
                key={key}
                className={`nav-item${activePage === key ? ' active' : ''}`}
                onClick={() => onNavigate(key)}
              >
                <Icon />
                <span>{label}</span>
                {info && <span className="nav-info-icon"><Icons.Info /></span>}
              </button>
            );
          })}

          <div className="nav-divider" />

          <button
            className={`nav-item${activePage === 'feedback-history' ? ' active' : ''}`}
            onClick={() => onNavigate('feedback-history')}
          >
            <Icons.History />
            <span>Feedback History</span>
          </button>

          <button className="nav-item" onClick={() => setFeedbackOpen(true)}>
            <Icons.Star />
            <span>Feedback</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="usage-bar-wrap">
            <div className="usage-label-row">
              <span className="usage-label">Knowledge Base</span>
              <span className="usage-count">{usedCount}/{limitCount}</span>
            </div>
            <div className="usage-bar">
              <div className="usage-fill" style={{ width: `${Math.min(usedPct, 100)}%` }} />
            </div>
            <div className="usage-sub">{usedPct}% used</div>
          </div>
          <div className="sidebar-upgrade-row">
            <button className="upgrade-btn">Upgrade</button>
          </div>
          <div className="sidebar-copyright">© 2025 Hintro. Made in India 🇮🇳</div>
        </div>
      </aside>

      <FeedbackDrawer open={feedbackOpen} onClose={() => setFeedbackOpen(false)} />

      <style>{`
        .sidebar {
          width: var(--sidebar-width);
          background: var(--color-surface);
          border-right: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0; left: 0;
          height: 100vh;
          z-index: 10;
        }
        .sidebar-logo {
          padding: 18px 16px 10px;
          font-size: 18px; font-weight: 700;
          color: var(--color-primary);
          letter-spacing: -0.3px;
        }
        .sidebar-nav {
          flex: 1; padding: 8px;
          display: flex; flex-direction: column; gap: 2px;
          overflow-y: auto;
        }
        .nav-item {
          display: flex; align-items: center; gap: 9px;
          width: 100%; padding: 8px 10px;
          border-radius: var(--radius-sm);
          color: var(--color-text-muted);
          font-size: 13px; font-weight: 500;
          text-align: left; transition: var(--transition);
        }
        .nav-item:hover { background: var(--color-bg); color: var(--color-text); }
        .nav-item.active { background: var(--color-primary-light); color: var(--color-primary); }
        .nav-item span { flex: 1; }
        .nav-info-icon { margin-left: auto; color: var(--color-text-hint); }
        .nav-divider { height: 1px; background: var(--color-border); margin: 8px 4px; }

        .sidebar-bottom { padding: 8px 8px 14px; }
        .usage-bar-wrap { padding: 8px 10px 10px; }
        .usage-label-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
        .usage-label { font-size: 11.5px; font-weight: 500; color: var(--color-text-muted); }
        .usage-count { font-size: 11px; color: var(--color-text-hint); }
        .usage-bar { height: 5px; background: var(--color-border); border-radius: 99px; overflow: hidden; }
        .usage-fill { height: 100%; background: var(--color-primary); border-radius: 99px; transition: width 0.5s ease; }
        .usage-sub { font-size: 11px; color: var(--color-text-hint); margin-top: 4px; }

        .sidebar-upgrade-row { padding: 4px 8px 6px; }
        .upgrade-btn {
          display: block; width: 100%; padding: 8px 12px;
          background: var(--color-text); color: #fff;
          border-radius: var(--radius-sm); font-size: 13px; font-weight: 500;
          text-align: center; transition: var(--transition);
        }
        .upgrade-btn:hover { background: #2d2d3a; }
        .sidebar-copyright { font-size: 11px; color: var(--color-text-hint); text-align: center; padding: 6px 10px 2px; }

        @media (max-width: 768px) {
          .sidebar { transform: translateX(-100%); }
        }
      `}</style>
    </>
  );
}
