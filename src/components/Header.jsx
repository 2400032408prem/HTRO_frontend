import { useState, useEffect, useRef } from 'react';
import { Icons } from './Icons';
import { getInitials } from '../utils/formatters';

export default function Header({ title, user, currentUserId, onSwitchUser, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const initials = getInitials(user?.firstName, user?.lastName);

  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <>
      <header className="header">
        <div className="header-title">{title}</div>
        <div className="header-right">
          <div className="user-switcher">
            {['u1', 'u2'].map((uid, i) => (
              <button
                key={uid}
                className={`user-btn${currentUserId === uid ? ' active' : ''}`}
                onClick={() => onSwitchUser(uid)}
              >
                User {i + 1}
              </button>
            ))}
          </div>

          <button className="tutorial-btn">
            <Icons.Play />
            Watch Tutorial
          </button>

          <div className="avatar-wrap" ref={menuRef}>
            <button className="avatar-btn" onClick={() => setMenuOpen((v) => !v)}>
              <div className="avatar">{initials}</div>
              <span className="avatar-caret"><Icons.ChevronDown /></span>
            </button>

            {menuOpen && (
              <div className="avatar-dropdown">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onLogout();
                  }}
                >
                  <Icons.Logout />
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <style>{`
        .header {
          height: var(--header-height);
          background: var(--color-surface);
          border-bottom: 1px solid var(--color-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          position: sticky;
          top: 0;
          z-index: 5;
        }
        .header-title { font-size: 16px; font-weight: 600; color: var(--color-text); }
        .header-right { display: flex; align-items: center; gap: 10px; }

        .user-switcher {
          display: flex;
          background: var(--color-bg);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          overflow: hidden;
        }
        .user-btn {
          padding: 5px 12px;
          font-size: 12px;
          font-weight: 500;
          color: var(--color-text-muted);
          transition: var(--transition);
        }
        .user-btn.active { background: var(--color-primary); color: #fff; }

        .tutorial-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          font-size: 13px;
          font-weight: 500;
          color: var(--color-text);
          transition: var(--transition);
        }
        .tutorial-btn:hover { border-color: var(--color-border-strong); }

        .avatar-wrap { position: relative; }
        .avatar-btn {
          display: flex;
          align-items: center;
          gap: 4px;
          color: var(--color-text-muted);
        }
        .avatar {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--color-primary), var(--color-purple));
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 13px;
          font-weight: 600;
        }
        .avatar-caret { color: var(--color-text-muted); }

        .avatar-dropdown {
          position: absolute;
          right: 0;
          top: calc(100% + 8px);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          box-shadow: var(--shadow-md);
          min-width: 130px;
          overflow: hidden;
          z-index: 100;
          animation: dropIn 0.12s ease;
        }
        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .avatar-dropdown button {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 9px 14px;
          font-size: 13px;
          color: var(--color-text);
          transition: var(--transition);
          white-space: nowrap;
        }
        .avatar-dropdown button:hover { background: var(--color-bg); }
      `}</style>
    </>
  );
}
