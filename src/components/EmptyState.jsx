import { Icons } from './Icons';

export default function EmptyState() {
  return (
    <>
      <div className="empty-state">
        <div className="empty-icon-wrap">
          <Icons.Calendar />
        </div>
        <div className="empty-title">No Recent Calls</div>
        <div className="empty-desc">
          Connect your Google Calendar to see upcoming meetings, get reminders,
          and join calls directly from Hintro.
        </div>
        <button className="empty-cta">Start a Call</button>
      </div>

      <style>{`
        .empty-state { padding: 52px 24px; text-align: center; }
        .empty-icon-wrap {
          width: 56px; height: 56px;
          margin: 0 auto 14px;
          color: var(--color-text-hint);
          display: flex; align-items: center; justify-content: center;
          background: var(--color-bg);
          border-radius: var(--radius);
        }
        .empty-title { font-size: 14px; font-weight: 600; color: var(--color-text); margin-bottom: 8px; }
        .empty-desc {
          font-size: 12.5px; color: var(--color-text-muted);
          max-width: 280px; margin: 0 auto 20px; line-height: 1.6;
        }
        .empty-cta {
          padding: 8px 20px;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          font-size: 13px; color: var(--color-text);
          background: var(--color-surface);
          transition: var(--transition);
        }
        .empty-cta:hover { border-color: var(--color-primary); color: var(--color-primary); }
      `}</style>
    </>
  );
}
