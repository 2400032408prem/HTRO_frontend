import { getFeedbacks } from '../utils/feedback';

export default function FeedbackHistory() {
  const feedbacks = getFeedbacks();

  return (
    <>
      <div className="fh-wrap">
        {feedbacks.length === 0 ? (
          <div className="fh-empty">
            <div className="fh-empty-icon">★</div>
            <p>No feedback submitted yet.</p>
            <span>Use the Feedback option in the sidebar to share your thoughts.</span>
          </div>
        ) : (
          <div className="fh-list">
            {[...feedbacks].reverse().map((fb) => (
              <div key={fb.id} className="fh-item">
                <div className="fh-item-top">
                  <div className="fh-left">
                    <div className="fh-stars">
                      {[1,2,3,4,5].map((v) => (
                        <span key={v} className={`fh-star${fb.rating >= v ? ' lit' : ''}`}>★</span>
                      ))}
                    </div>
                    {fb.category && <span className="fh-category">{fb.category}</span>}
                  </div>
                  <span className="fh-date">
                    {new Date(fb.createdAt).toLocaleDateString('en-US', {
                      month: 'short', day: 'numeric', year: 'numeric',
                    })}
                  </span>
                </div>
                {fb.text && <p className="fh-text">{fb.text}</p>}
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .fh-wrap { max-width: 600px; }
        .fh-empty {
          text-align: center; padding: 60px 24px;
          color: var(--color-text-muted);
        }
        .fh-empty-icon { font-size: 36px; color: var(--color-border); margin-bottom: 12px; }
        .fh-empty p { font-size: 14px; font-weight: 500; color: var(--color-text); margin-bottom: 6px; }
        .fh-empty span { font-size: 12.5px; }

        .fh-list { display: flex; flex-direction: column; gap: 12px; }
        .fh-item {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius); padding: 14px 16px;
          transition: var(--transition);
        }
        .fh-item:hover { box-shadow: var(--shadow); }
        .fh-item-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
        .fh-left { display: flex; align-items: center; gap: 8px; }
        .fh-stars { display: flex; gap: 3px; }
        .fh-star { font-size: 16px; color: var(--color-border); }
        .fh-star.lit { color: var(--color-amber); }
        .fh-category {
          font-size: 11px; font-weight: 500;
          padding: 2px 8px;
          background: var(--color-primary-light);
          color: var(--color-primary);
          border-radius: 99px;
        }
        .fh-date { font-size: 12px; color: var(--color-text-hint); }
        .fh-text { font-size: 13.5px; color: var(--color-text-muted); line-height: 1.5; }
      `}</style>
    </>
  );
}
