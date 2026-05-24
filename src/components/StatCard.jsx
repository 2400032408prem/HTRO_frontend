export default function StatCard({ label, value, iconBg, icon }) {
  return (
    <>
      <div className="stat-card">
        <div className="stat-icon" style={{ background: iconBg }}>
          {icon}
        </div>
        <div className="stat-body">
          <div className="stat-label">{label}</div>
          <div className="stat-value">{value}</div>
        </div>
      </div>

      <style>{`
        .stat-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: var(--transition);
        }
        .stat-card:hover { box-shadow: var(--shadow); }
        .stat-icon {
          width: 42px;
          height: 42px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .stat-label {
          font-size: 12px;
          color: var(--color-text-muted);
          font-weight: 500;
          margin-bottom: 4px;
        }
        .stat-value {
          font-size: 20px;
          font-weight: 600;
          color: var(--color-text);
          line-height: 1.1;
        }
      `}</style>
    </>
  );
}
