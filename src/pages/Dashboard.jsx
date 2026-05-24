import { useDashboard } from '../hooks/useDashboard';
import StatCard from '../components/StatCard';
import EmptyState from '../components/EmptyState';
import HowItWorks from '../components/HowItWorks';
import { Icons } from '../components/Icons';
import {
  formatDuration,
  formatLastSession,
  groupCallsByDate,
  formatCallTime,
} from '../utils/formatters';

export default function Dashboard({ userId }) {
  const { data, loading, error } = useDashboard(userId);

  if (loading) return <DashboardSkeleton />;
  if (error) return <div className="dash-error">Failed to load: {error}</div>;

  const { dashboard, stats, calls } = data;
  const user = dashboard?.user || {};
  const firstName = user.firstName || 'there';
  const sessions = calls?.callSessions || [];
  const isEmpty = sessions.length === 0;

  const totalSessions = stats?.totalSessions ?? 0;
  const avgDuration = stats?.averageDuration ?? 0;
  const aiUsed = stats?.totalAIInteractions ?? 0;
  const lastSession = formatLastSession(stats?.lastSession);

  const groupedSessions = groupCallsByDate(sessions);

  return (
    <>
      <div className="dash-wrap">
        <div className="welcome-row">
          <div>
            <h2 className="welcome-heading">Hi, {firstName} 👋 Welcome to Hintro</h2>
            <p className="welcome-sub">Ready to make your next call smarter?</p>
          </div>
          <button className="start-new-btn">Start New Call</button>
        </div>

        <div className="stat-grid">
          <StatCard
            label="Total Sessions"
            value={totalSessions}
            iconBg="var(--color-stat-sessions-bg)"
            icon={<Icons.PieChart size={20} color="var(--color-stat-sessions-icon)" />}
          />
          <StatCard
            label="Average Duration"
            value={formatDuration(avgDuration)}
            iconBg="var(--color-stat-duration-bg)"
            icon={<Icons.Clock size={20} color="var(--color-stat-duration-icon)" />}
          />
          <StatCard
            label="AI Used"
            value={aiUsed ? `${aiUsed} times` : '0'}
            iconBg="var(--color-stat-ai-bg)"
            icon={<Icons.Bolt size={20} color="var(--color-stat-ai-icon)" />}
          />
          <StatCard
            label="Last Session"
            value={lastSession}
            iconBg="var(--color-stat-last-bg)"
            icon={<Icons.CalendarStat size={20} color="var(--color-stat-last-icon)" />}
          />
        </div>

        {isEmpty && <HowItWorks />}

        <div className="recent-calls-section">
          <h3 className="section-title">Recent calls</h3>
          <div className="calls-card">
            {isEmpty ? (
              <EmptyState />
            ) : (
              Object.entries(groupedSessions).map(([date, items]) => (
                <div key={date}>
                  <div className="date-group-label">{date}</div>
                  {items.map((session) => (
                    <CallRow key={session._id} session={session} />
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <style>{`
        .dash-wrap { max-width: 900px; }
        .dash-error { color: var(--color-red); padding: 20px; font-size: 14px; }

        .welcome-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 12px;
        }
        .welcome-heading { font-size: 20px; font-weight: 600; color: var(--color-text); margin-bottom: 3px; }
        .welcome-sub { font-size: 13px; color: var(--color-text-muted); }
        .start-new-btn {
          padding: 9px 18px;
          background: var(--color-text);
          color: #fff;
          border-radius: var(--radius-sm);
          font-size: 13.5px;
          font-weight: 500;
          white-space: nowrap;
          transition: var(--transition);
        }
        .start-new-btn:hover { background: #2d2d3a; }

        .stat-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-bottom: 28px;
        }

        .recent-calls-section { margin-top: 28px; }
        .section-title {
          font-size: 15px;
          font-weight: 600;
          color: var(--color-text);
          margin-bottom: 16px;
        }
        .calls-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          overflow: hidden;
        }
        .date-group-label {
          font-size: 12px;
          color: var(--color-text-muted);
          font-weight: 500;
          padding: 10px 16px 4px;
          background: var(--color-bg);
          border-bottom: 1px solid var(--color-border);
        }

        @media (max-width: 800px) { .stat-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 480px) {
          .stat-grid { grid-template-columns: 1fr 1fr; }
          .welcome-row { flex-direction: column; }
        }
      `}</style>
    </>
  );
}

function CallRow({ session }) {
  const time = formatCallTime(session.started_at || session.createdAt);
  const clientLetter = (session.client || 'C')[0].toUpperCase();
  const participants = (session.participants || []).map((p) => p.name).join(', ');
  const title = session.description || 'Call Session';
  const duration = formatDuration(session.duration);

  // Deterministic color per client letter
  const colors = ['#667eea,#764ba2', '#f093fb,#f5576c', '#4facfe,#00f2fe', '#43e97b,#38f9d7', '#fa709a,#fee140'];
  const colorIdx = clientLetter.charCodeAt(0) % colors.length;

  return (
    <>
      <div className="call-row">
        <div className="call-avatar" style={{ background: `linear-gradient(135deg, ${colors[colorIdx]})` }}>
          {clientLetter}
        </div>
        <div className="call-info">
          <div className="call-title">{title}</div>
          <div className="call-participants">{participants}</div>
        </div>
        <div className="call-meta">
          <div className="call-duration">{duration}</div>
          <div className="call-time">{time}</div>
        </div>
        <button className="call-menu-btn" aria-label="More options">
          <Icons.DotsVertical />
        </button>
      </div>

      <style>{`
        .call-row {
          display: flex;
          align-items: center;
          padding: 12px 16px;
          border-bottom: 1px solid var(--color-border);
          gap: 12px;
          transition: var(--transition);
        }
        .call-row:last-child { border-bottom: none; }
        .call-row:hover { background: var(--color-bg); }
        .call-avatar {
          width: 38px; height: 38px;
          border-radius: var(--radius-sm);
          display: flex; align-items: center; justify-content: center;
          color: #fff; font-size: 14px; font-weight: 600; flex-shrink: 0;
        }
        .call-info { flex: 1; min-width: 0; }
        .call-title { font-size: 13.5px; font-weight: 500; color: var(--color-text); }
        .call-participants {
          font-size: 12px; color: var(--color-text-muted); margin-top: 2px;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .call-meta { text-align: right; flex-shrink: 0; }
        .call-duration {
          font-size: 12.5px; font-weight: 500; color: var(--color-text);
        }
        .call-time { font-size: 11.5px; color: var(--color-text-muted); margin-top: 2px; }
        .call-menu-btn {
          color: var(--color-text-hint); padding: 4px;
          border-radius: var(--radius-xs); transition: var(--transition);
        }
        .call-menu-btn:hover { background: var(--color-border); color: var(--color-text); }
      `}</style>
    </>
  );
}

function DashboardSkeleton() {
  return (
    <>
      <div className="skeleton-wrap">
        <div className="skel skel-title" />
        <div className="skel-grid">
          {[0,1,2,3].map(i => <div key={i} className="skel skel-card" />)}
        </div>
        <div className="skel skel-section" />
        {[0,1,2,3].map(i => <div key={i} className="skel skel-row" />)}
      </div>
      <style>{`
        .skeleton-wrap { max-width: 900px; }
        .skel {
          background: linear-gradient(90deg, var(--color-border) 25%, var(--color-bg) 50%, var(--color-border) 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s infinite;
          border-radius: var(--radius-sm);
        }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        .skel-title { height: 28px; width: 300px; margin-bottom: 24px; }
        .skel-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 14px; margin-bottom: 28px; }
        .skel-card { height: 80px; border-radius: var(--radius); }
        .skel-section { height: 20px; width: 120px; margin-bottom: 16px; }
        .skel-row { height: 62px; border-radius: var(--radius-sm); margin-bottom: 1px; }
      `}</style>
    </>
  );
}
