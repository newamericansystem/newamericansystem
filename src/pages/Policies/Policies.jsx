import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import POLICIES from '../../data/policies';
import './Policies.css';

export default function Policies() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const fromHash = POLICIES.find((p) => `#${p.id}` === hash);
  const [active, setActive] = useState(fromHash ? fromHash.id : POLICIES[0].id);

  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => { if (fromHash) setActive(fromHash.id); }, [fromHash]);

  const p = POLICIES.find((x) => x.id === active);
  const hasDrafts = POLICIES.some((x) => x.draft);

  function pick(id) {
    setActive(id);
    navigate(`#${id}`, { replace: true });
  }

  function onKey(e) {
    const i = POLICIES.findIndex((x) => x.id === active);
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = POLICIES[(i + step + POLICIES.length) % POLICIES.length];
    pick(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  }

  return (
    <>
      <Header backLink="/" backLabel="Home" />

      <main className="pol-page">
        <div className="pol-hero">
          <p className="pol-lbl">Policy</p>
          <h1>Our Policies</h1>
          <p>What we&rsquo;re fighting for, on all the issues.</p>
        </div>

        {hasDrafts && (
          <p className="pol-note">
            Draft wording. Review and approve each issue before this page goes live.
          </p>
        )}

        <div className="pol-tabs" role="tablist" aria-label="Policy areas" onKeyDown={onKey}>
          {POLICIES.map((x) => (
            <button
              key={x.id}
              id={`tab-${x.id}`}
              role="tab"
              aria-selected={x.id === active}
              aria-controls="pol-panel"
              tabIndex={x.id === active ? 0 : -1}
              className={x.id === active ? 'on' : ''}
              onClick={() => pick(x.id)}
            >
              {x.name}
            </button>
          ))}
        </div>

        <section
          id="pol-panel"
          className="pol-card"
          role="tabpanel"
          aria-labelledby={`tab-${p.id}`}
          key={p.id}
        >
          <h2>{p.name}</h2>
          <p className="pol-stance">{p.stance}</p>

          <ol className="pol-planks">
            {p.planks.map((k, i) => (
              <li key={k.title}>
                <span className="pol-n">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{k.title}</h3>
                  <p>{k.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {p.bill && (
            <Link to={p.bill.to} className="pol-bill">{p.bill.label} &rarr;</Link>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
