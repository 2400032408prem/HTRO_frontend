import { useEffect } from 'react';

export default function LogoutModal({ open, onCancel, onConfirm }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <>
      <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onCancel(); }}>
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <h3 id="modal-title">Leaving already?</h3>
          <p>You can log back in anytime to continue your meetings with Hintro.</p>
          <div className="modal-btns">
            <button className="modal-btn-cancel" onClick={onCancel}>Cancel</button>
            <button className="modal-btn-confirm" onClick={onConfirm}>Log out</button>
          </div>
        </div>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.45);
          z-index: 999;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.15s ease;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .modal {
          background: var(--color-surface);
          border-radius: var(--radius);
          padding: 28px;
          max-width: 380px;
          width: 90%;
          animation: slideUp 0.18s ease;
        }
        @keyframes slideUp {
          from { transform: translateY(8px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .modal h3 { font-size: 16px; font-weight: 600; margin-bottom: 10px; }
        .modal p { font-size: 13.5px; color: var(--color-text-muted); line-height: 1.5; margin-bottom: 24px; }
        .modal-btns { display: flex; gap: 10px; justify-content: flex-end; }
        .modal-btn-cancel {
          padding: 8px 18px;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          font-size: 13px;
          background: var(--color-surface);
          color: var(--color-text);
          transition: var(--transition);
        }
        .modal-btn-cancel:hover { border-color: var(--color-border-strong); }
        .modal-btn-confirm {
          padding: 8px 18px;
          background: var(--color-text);
          color: #fff;
          border-radius: var(--radius-sm);
          font-size: 13px;
          font-weight: 500;
          transition: var(--transition);
        }
        .modal-btn-confirm:hover { background: #2d2d3a; }
      `}</style>
    </>
  );
}
