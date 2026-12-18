import './PhaseTracker.css';

// A row of steps with the current one highlighted. Vertical on phones.
export default function PhaseTracker({ steps, current, label = 'Status' }) {
  return (
    <div className="trk" aria-label={`${label}: ${steps[current]}`}>
      <ol className="trk-steps" style={{ '--n': steps.length }}>
        {steps.map((s, i) => (
          <li key={s} className={i < current ? 'done' : i === current ? 'now' : ''}>
            <span className="trk-dot" />
            <span className="trk-name">{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
