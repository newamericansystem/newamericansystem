import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import CAMPAIGNS from '../../data/campaigns';
import './Campaigns.css';

function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  });
}

const pct = (p) => `${p.approx ? '~' : ''}${p.pct}%`;

function ResultBar({ r }) {
  const { dem, rep } = r;
  const margin = Math.abs(dem.pct - rep.pct).toFixed(1).replace(/\.0$/, '');
  return (
    <div className="res">
      <div className="res-bar" role="img" aria-label={`${dem.name} ${pct(dem)}, ${rep.name} ${pct(rep)}`}>
        <span className="res-d" style={{ width: `${dem.pct}%` }} />
        <span className="res-r" style={{ width: `${rep.pct}%` }} />
      </div>
      <div className="res-key">
        <span><b>{dem.name} (D)</b> {pct(dem)}</span>
        <span className="res-margin">{dem.approx ? '~' : ''}{margin}-pt margin</span>
        <span><b>{rep.name} (R)</b> {pct(rep)}</span>
      </div>
    </div>
  );
}

function RaceCard({ c, i }) {
  return (
    <article className="race">
      <div className="race-top">
        <span className="race-tag">Top Target</span>
        <p className="race-chamber">{c.chamber}</p>
      </div>
      <div className="race-head">
        <span className="race-rank">{String(i + 1).padStart(2, '0')}</span>
        <div>
          <h2>{c.district}</h2>
          <p className="race-area">{c.area}</p>
        </div>
      </div>

      <div className="race-result">
        <p className="race-lbl">{c.lastResult.year} result</p>
        <p className="race-sum">{c.lastResult.summary}</p>
        <ResultBar r={c.lastResult} />
      </div>

      <dl className="race-facts">
        <div><dt>Seat held by</dt><dd>{c.holder}</dd></div>
        <div><dt>Next election</dt><dd>{formatDate(c.next)}</dd></div>
      </dl>
    </article>
  );
}

export default function Campaigns() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <Header backLink="/" backLabel="Home" />

      <main className="camp-page">
        <div className="camp-hero">
          <p className="camp-lbl">Action</p>
          <h1>Active Campaigns</h1>
          <p>The seats we&rsquo;re fighting to win back.</p>
        </div>

        <h2 className="camp-sec">Top Targets <span>Texas House</span></h2>
        <div className="race-list">
          {CAMPAIGNS.map((c, i) => <RaceCard key={c.id} c={c} i={i} />)}
        </div>

        <div className="camp-cta">
          <p>Want to help flip these seats back?</p>
          <Link to="/#join" className="btn btn-gold">Join the Movement</Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
