import { useState, useEffect } from 'react';
import { saveFeedback } from '../utils/feedback';

const CATEGORIES = ['UI/UX', 'Performance', 'Features', 'Bug Report', 'Other'];

export default function FeedbackDrawer({ open, onClose }) {
  const [step, setStep] = useState(1); // 1=category, 2=rating+text, 3=success
  const [category, setCategory] = useState('');
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [text, setText] = useState('');

  useEffect(() => {
    if (open) { setStep(1); setCategory(''); setRating(0); setHovered(0); setText(''); }
  }, [open]);

  function handleSubmit() {
    if (!rating) return;
    saveFeedback({ rating, text, category });
    setStep(3);
    setTimeout(onClose, 1800);
  }

  const displayRating = hovered || rating;

  return (
    <>
      <div className={`fd-drawer${open ? ' open' : ''}`} aria-hidden={!open}>
        <div className="fd-header">
          <span className="fd-title">
            {step === 1 ? 'Share Feedback' : step === 2 ? 'Rate your experience' : 'Thank you!'}
          </span>
          <button className="fd-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        {step === 1 && (
          <>
            <p className="fd-sub">What would you like to give feedback on?</p>
            <div className="fd-categories">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  className={`fd-cat${category === c ? ' selected' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <button
              className={`fd-submit${category ? '' : ' disabled'}`}
              onClick={() => category && setStep(2)}
              disabled={!category}
            >
              Continue
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <p className="fd-sub">Category: <strong>{category}</strong></p>
            <div className="fd-stars" role="group" aria-label="Star rating">
              {[1,2,3,4,5].map((v) => (
                <button
                  key={v}
                  className={`fd-star${displayRating >= v ? ' lit' : ''}`}
                  onClick={() => setRating(v)}
                  onMouseEnter={() => setHovered(v)}
                  onMouseLeave={() => setHovered(0)}
                  aria-label={`${v} star`}
                >★</button>
              ))}
            </div>
            <textarea
              className="fd-textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Tell us what you think..."
              rows={3}
            />
            <div className="fd-btn-row">
              <button className="fd-back" onClick={() => setStep(1)}>Back</button>
              <button
                className={`fd-submit fd-submit-sm${rating ? '' : ' disabled'}`}
                onClick={handleSubmit}
                disabled={!rating}
              >
                Submit
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <div className="fd-success">
            <div className="fd-check">✓</div>
            <div>Thanks for your feedback!</div>
          </div>
        )}
      </div>

      {open && <div className="fd-backdrop" onClick={onClose} />}

      <style>{`
        .fd-backdrop { position: fixed; inset: 0; z-index: 40; }
        .fd-drawer {
          position: fixed; bottom: 0; left: 0;
          width: 300px;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 12px 12px 0 0;
          box-shadow: 0 -4px 24px rgba(0,0,0,0.1);
          z-index: 50; padding: 20px;
          transform: translateY(100%);
          transition: transform 0.25s cubic-bezier(.4,0,.2,1);
        }
        .fd-drawer.open { transform: translateY(0); }
        .fd-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
        .fd-title { font-size: 14px; font-weight: 600; }
        .fd-close { font-size: 20px; color: var(--color-text-muted); line-height: 1; transition: color 0.15s; }
        .fd-close:hover { color: var(--color-text); }
        .fd-sub { font-size: 12.5px; color: var(--color-text-muted); margin-bottom: 12px; }
        .fd-sub strong { color: var(--color-text); }

        .fd-categories { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 16px; }
        .fd-cat {
          padding: 5px 12px;
          border: 1px solid var(--color-border);
          border-radius: 99px;
          font-size: 12.5px; color: var(--color-text-muted);
          background: var(--color-surface);
          transition: var(--transition);
        }
        .fd-cat:hover { border-color: var(--color-primary); color: var(--color-primary); }
        .fd-cat.selected { border-color: var(--color-primary); background: var(--color-primary-light); color: var(--color-primary); font-weight: 500; }

        .fd-stars { display: flex; gap: 6px; margin-bottom: 14px; }
        .fd-star { font-size: 26px; color: var(--color-border); transition: color 0.1s, transform 0.1s; line-height: 1; }
        .fd-star.lit { color: var(--color-amber); }
        .fd-star:hover { transform: scale(1.15); }

        .fd-textarea {
          width: 100%; border: 1px solid var(--color-border);
          border-radius: var(--radius-sm); padding: 10px;
          font-size: 13px; resize: none; color: var(--color-text);
          outline: none; transition: border-color 0.15s;
          min-height: 80px; background: var(--color-surface);
        }
        .fd-textarea:focus { border-color: var(--color-primary); }

        .fd-btn-row { display: flex; gap: 8px; margin-top: 10px; }
        .fd-back {
          flex: 1; padding: 9px;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          font-size: 13px; color: var(--color-text);
          background: var(--color-surface);
          transition: var(--transition);
        }
        .fd-back:hover { border-color: var(--color-border-strong); }

        .fd-submit {
          width: 100%; padding: 9px;
          background: var(--color-primary); color: #fff;
          border-radius: var(--radius-sm); font-size: 13px; font-weight: 500;
          transition: background 0.15s;
        }
        .fd-submit-sm { flex: 2; width: auto; }
        .fd-submit:hover:not(.disabled) { background: var(--color-primary-hover); }
        .fd-submit.disabled { opacity: 0.45; cursor: not-allowed; }

        .fd-success {
          text-align: center; padding: 24px 0;
          color: var(--color-green); font-weight: 500; font-size: 14px;
          display: flex; flex-direction: column; align-items: center; gap: 8px;
        }
        .fd-check { font-size: 32px; }
      `}</style>
    </>
  );
}
