import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import DistrictMap from '../../components/DistrictMap';
import CAMPAIGNS from '../../data/campaigns';
import './Campaigns.css';

// District outlines: src/data/districts/<campaign id>.json
const SHAPES = Object.fromEntries(
  Object.entries(import.meta.glob('../../data/districts/*.json', { eager: true }))
    .map(([path, mod]) => [path.split('/').pop().replace('.json', ''), mod.default])
);

function RaceCard({ c }) {
  const shape = SHAPES[c.id];
  return (
    <article className="race">
      <div className="race-top">
        <span className="race-tag">Top Target</span>
        <p className="race-chamber">{c.chamber}</p>
      </div>
      <div className="race-body">
        <div className="race-text">
          <h2>{c.district}</h2>
          <p className="race-area">{c.area}</p>
          <p className="race-margin">{c.winner.party}+{c.margin}</p>
          <p className="race-who">
            {c.winner.name} ({c.winner.party}) defeated {c.loser.name} ({c.loser.party})
            <span> in {c.year}</span>
          </p>
        </div>
        {shape && (
          <div className="race-map">
            <DistrictMap geo={shape} label={c.district} />
          </div>
        )}
      </div>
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
          {CAMPAIGNS.map((c) => <RaceCard key={c.id} c={c} />)}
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
