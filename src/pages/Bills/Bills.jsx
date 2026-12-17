import { useEffect, useMemo, useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import BILLS, { STAGES, AREAS } from '../../data/bills';
import './Bills.css';

const where = (b) =>
  b.level === 'federal' ? `U.S. ${b.chamber}` : `${b.state} ${b.chamber}`;

const regionOf = (b) => (b.level === 'federal' ? 'Congress' : b.state);

function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

function Tracker({ stage }) {
  return (
    <div className="trk" aria-label={`Status: ${STAGES[stage]}`}>
      <ol className="trk-bar">
        {STAGES.map((s, i) => (
          <li
            key={s}
            className={i < stage ? 'done' : i === stage ? 'now' : ''}
            title={s}
          />
        ))}
      </ol>
      <p className="trk-label">
        <span>{STAGES[stage]}</span>
        <span className="trk-of">Step {stage + 1} of {STAGES.length}</span>
      </p>
    </div>
  );
}

function BillCard({ b }) {
  return (
    <article className={`bill${b.stage === STAGES.length - 1 ? ' bill-law' : ''}`}>
      <div className="bill-top">
        <span className="bill-num">{b.number}</span>
        <span className="bill-where">{where(b)}</span>
        <span className="bill-area">{b.area}</span>
        {b.sample && <span className="bill-sample">Sample</span>}
      </div>
      <h3>{b.title}</h3>
      <p className="bill-sum">{b.summary}</p>
      <Tracker stage={b.stage} />
      <div className="bill-foot">
        <p>
          <span className="bill-date">{formatDate(b.lastAction.date)}</span>
          {b.lastAction.text}
        </p>
        {b.url && (
          <a href={b.url} target="_blank" rel="noreferrer">Read the bill &rarr;</a>
        )}
      </div>
    </article>
  );
}

export default function Bills() {
  const [region, setRegion] = useState('All');
  const [area, setArea] = useState('All');
  const [q, setQ] = useState('');

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const regions = useMemo(() => {
    const counts = {};
    BILLS.forEach((b) => { counts[regionOf(b)] = (counts[regionOf(b)] || 0) + 1; });
    const states = Object.keys(counts).filter((r) => r !== 'Congress').sort();
    return [...(counts.Congress ? ['Congress'] : []), ...states].map((r) => ({ name: r, count: counts[r] }));
  }, []);

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return BILLS
      .filter((b) => region === 'All' || regionOf(b) === region)
      .filter((b) => area === 'All' || b.area === area)
      .filter((b) => !term || [b.number, b.title, b.summary, where(b)].join(' ').toLowerCase().includes(term))
      .sort((a, b) => b.lastAction.date.localeCompare(a.lastAction.date));
  }, [region, area, q]);

  const total = BILLS.length;
  const federal = BILLS.filter((b) => b.level === 'federal').length;
  const stateCount = new Set(BILLS.filter((b) => b.level === 'state').map((b) => b.state)).size;
  const laws = BILLS.filter((b) => b.stage === STAGES.length - 1).length;
  const hasSamples = BILLS.some((b) => b.sample);

  return (
    <>
      <Header backLink="/" backLabel="Home" />

      <main className="bills-page">
        <div className="bills-hero">
          <p className="bills-lbl">Legislation</p>
          <h1>Active Bills</h1>
          <p>
            The America First bills we&rsquo;re working on in Congress and in
            state legislatures, and where each one stands.
          </p>
        </div>

        {hasSamples && (
          <p className="bills-note">
            Sample entries shown for layout. Replace them with real bills before this page goes live.
          </p>
        )}

        <dl className="bills-stats">
          <div><dt>Bills</dt><dd>{total}</dd></div>
          <div><dt>In Congress</dt><dd>{federal}</dd></div>
          <div><dt>States</dt><dd>{stateCount}</dd></div>
          <div className="hl"><dt>Signed into law</dt><dd>{laws}</dd></div>
        </dl>

        <div className="bills-body">
          <aside className="bills-side">
            <h2>Where</h2>
            <ul className="region-list">
              <li>
                <button className={region === 'All' ? 'on' : ''} onClick={() => setRegion('All')}>
                  <span>Everywhere</span><span>{total}</span>
                </button>
              </li>
              {regions.map((r) => (
                <li key={r.name}>
                  <button className={region === r.name ? 'on' : ''} onClick={() => setRegion(r.name)}>
                    <span>{r.name}</span><span>{r.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <section className="bills-main">
            <div className="bills-filters">
              <div className="chips" role="group" aria-label="Policy area">
                {['All', ...AREAS].map((a) => (
                  <button key={a} className={area === a ? 'on' : ''} onClick={() => setArea(a)}>
                    {a}
                  </button>
                ))}
              </div>
              <input
                type="search"
                placeholder="Search bills"
                aria-label="Search bills"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>

            {shown.length ? (
              <div className="bill-list">
                {shown.map((b) => <BillCard key={b.id} b={b} />)}
              </div>
            ) : (
              <p className="bills-empty">No bills match these filters.</p>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
