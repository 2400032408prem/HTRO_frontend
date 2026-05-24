import { Icons } from './Icons';

const STEPS = [
  {
    label: 'STEP 1',
    icon: <Icons.Upload />,
    title: 'Upload your files',
    desc: 'Add files to your knowledge base to help Hintro understand your calls better.',
    cta: 'Upload Files',
  },
  {
    label: 'STEP 2',
    icon: <Icons.Phone />,
    title: 'Start a Call',
    desc: 'Join meetings and let Hintro assist you in real time with AI-powered insights.',
    cta: 'Start a Call',
  },
  {
    label: 'STEP 3',
    icon: <Icons.BarChart />,
    title: 'View Insights',
    desc: 'Review notes and action items after the call.',
    cta: 'View Insights',
  },
];

export default function HowItWorks() {
  return (
    <>
      <section className="hiw-wrap">
        <h2 className="hiw-title">How it works</h2>
        <div className="hiw-grid">
          {STEPS.map((step) => (
            <div key={step.label} className="hiw-card">
              <div className="hiw-step-label">{step.label}</div>
              <div className="hiw-icon">{step.icon}</div>
              <div className="hiw-card-title">{step.title}</div>
              <p className="hiw-card-desc">{step.desc}</p>
              <button className="hiw-cta">{step.cta}</button>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .hiw-wrap { margin-top: 28px; }
        .hiw-title {
          font-size: 15px;
          font-weight: 600;
          text-align: center;
          margin-bottom: 16px;
          color: var(--color-text);
        }
        .hiw-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }
        .hiw-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          padding: 20px;
        }
        .hiw-step-label {
          font-size: 10px;
          font-weight: 600;
          color: var(--color-text-hint);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 12px;
        }
        .hiw-icon {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-sm);
          background: var(--color-primary-light);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-primary);
          margin-bottom: 12px;
        }
        .hiw-card-title { font-size: 13.5px; font-weight: 600; margin-bottom: 6px; }
        .hiw-card-desc { font-size: 12.5px; color: var(--color-text-muted); line-height: 1.5; }
        .hiw-cta {
          margin-top: 12px;
          padding: 6px 14px;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          font-size: 12px;
          color: var(--color-text);
          background: var(--color-surface);
          transition: var(--transition);
        }
        .hiw-cta:hover { border-color: var(--color-border-strong); }
        @media (max-width: 600px) {
          .hiw-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}
