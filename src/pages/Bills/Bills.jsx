import { useEffect } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import BILLS, { STAGES } from '../../data/bills';
import './Bills.css';

function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

function Tracker({ stage }) {
  return (
    <div className="trk" aria-label={`Status: ${STAGES[stage]}`}>
      <ol className="trk-steps" style={{ '--n': STAGES.length }}>
        {STAGES.map((s, i) => (
          <li key={s} className={i < stage ? 'done' : i === stage ? 'now' : ''}>
            <span className="trk-dot" />
            <span className="trk-name">{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function BillCard({ b }) {
  const tags = [b.area, b.number].filter(Boolean);
  return (
    <article className="bill">
      {(tags.length > 0 || b.where) && (
        <div className="bill-top">
          <div className="bill-tags">
            {tags.map((m) => <span key={m}>{m}</span>)}
          </div>
          {b.where && <p className="bill-where">{b.where}</p>}
        </div>
      )}
      <h2>{b.name}</h2>
      {b.fullName && b.fullName !== b.name && <p className="bill-full">{b.fullName}</p>}
      {b.summary && <p className="bill-sum">{b.summary}</p>}
      {b.details && (
        <details className="bill-more">
          <summary>Details</summary>
          {b.details.map((d) => <p key={d}>{d}</p>)}
        </details>
      )}
      <p className="bill-status">
        Status: <strong>{STAGES[b.stage]}</strong>
      </p>
      <Tracker stage={b.stage} />
      {(b.lastAction || b.url) && (
        <div className="bill-foot">
          {b.lastAction && (
            <p>
              <span className="bill-date">{formatDate(b.lastAction.date)}</span>
              {b.lastAction.text}
            </p>
          )}
          {b.url && (
            <a href={b.url} target="_blank" rel="noreferrer">Read the bill &rarr;</a>
          )}
        </div>
      )}
    </article>
  );
}

export default function Bills() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <Header backLink="/" backLabel="Home" />

      <main className="bills-page">
        <div className="bills-hero">
          <p className="bills-lbl">Legislation</p>
          <h1>Active Bills</h1>
          <p>The America First legislation we&rsquo;re working on, and where it stands.</p>
        </div>

        <div className="bill-list">
          {BILLS.map((b) => <BillCard key={b.id} b={b} />)}
        </div>
      </main>

      <Footer />
    </>
  );
}
