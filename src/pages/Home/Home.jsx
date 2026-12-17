import { useState, useEffect, useRef } from 'react';
import Footer from '../../components/Footer';
import './Home.css';

const STEPS = [
  {
    name: 'Proposal',
    link: { label: 'Read our policies', href: '#' }, // TODO: policies URL
    text: 'We collaborate with industry experts, economists, and legal talent to draft America First policy on immigration, crime, trade, manufacturing, and housing.',
  },
  {
    name: 'Bill',
    link: { label: 'Track active bills', href: '#' }, // TODO: bills URL
    text: 'We partner with elected officials to bring those America First bills to Congress and State Legislatures across the country, and provide expert evidence and legal policy recommendations to guide legislation through committees to the floor.',
  },
  {
    name: 'Action',
    link: { label: 'View our campaigns', href: '#' }, // TODO: campaigns URL
    text: 'We organize voters in the competitive districts that decide the vote: hosting events, making calls, knocking doors, testifying at hearings, producing content, and getting America First candidates and legislation across the finish line.',
  },
];

function Process() {
  const ref = useRef(null);
  const [active, setActive] = useState(-1);
  const [seen, setSeen] = useState(-1);
  const [hover, setHover] = useState(-1);
  const lit = hover !== -1 ? hover : active;

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const items = ref.current?.querySelectorAll('.step');
      if (!items) return;
      const vh = window.innerHeight;
      // Light the box nearest the middle of the screen, once it's well in view.
      let hit = -1, best = Infinity;
      items.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - vh / 2);
        if (r.top < vh * 0.7 && r.bottom > vh * 0.3 && d < best) { best = d; hit = i; }
      });
      setActive(hit);
      if (hit !== -1) setSeen((s) => Math.max(s, hit));
    }
    function onScroll() { if (!frame) frame = requestAnimationFrame(update); }
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol className="process" ref={ref}>
      {STEPS.map((s, i) => (
        <li
          key={s.name}
          className={`step${i <= seen ? ' in' : ''}${i === lit ? ' lit' : ''}`}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(i)}
          onPointerLeave={() => setHover(-1)}
        >
          <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
          <h3>{s.name}</h3>
          <p>{s.text}</p>
          <a className="step-link" href={s.link.href}>{s.link.label} &rarr;</a>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  function handleSignup(e) {
    e.preventDefault();
    if (!firstName.trim() || !email.trim()) return;
    setSent(true);
    setFirstName('');
    setEmail('');
  }

  return (
    <>
      <header className="masthead">
        <h1 className="mast-title">New American System</h1>
        <div className="mast-bar"></div>
        <nav className="mast-nav">
          <a href="#mission">Mission</a>
          <a href="#index">The Index</a>
          <a href="#join">Sign Up</a>
        </nav>
      </header>

      <section className="hero">
        <h2>Our Future Is Worth <em>Fighting For</em></h2>
        <p>
          We&rsquo;re not a think tank, we&rsquo;re a <strong><em>do-tank</em></strong>, building
          the coalition to save America.
        </p>
        <a href="#join" className="btn btn-gold">Join Us</a>
      </section>

      <section className="sec" id="mission">
        <div className="sec-in">
          <p className="sec-lbl">Mission</p>
          <h2 className="sec-h">
            Most America First policies never become law.{' '}
            <span className="hl">We change that.</span>
          </h2>
          <Process />
        </div>
      </section>

      <section className="sec sec-center" id="index">
        <div className="sec-in">
          <p className="sec-lbl">Accountability</p>
          <h2 className="sec-h">The America First Index</h2>
          <p className="bt">
            The Index scores Republicans in Congress from 1 to 100 on whether
            their votes match the America First positions they ran on: trade,
            manufacturing, immigration, and financial accountability.
          </p>
          <a href="https://americafirstindex.us" target="_blank" rel="noreferrer" className="btn btn-line">
            See the scores &rarr;
          </a>
        </div>
      </section>

      <section className="sec" id="join">
        <div className="signup">
          <h2>Get Updates</h2>
          <p>Index scores, policy work, and events. No spam.</p>
          {sent ? (
            <p className="sf-done">Thanks, you&rsquo;re on the list.</p>
          ) : (
            <form className="sf" onSubmit={handleSignup}>
              <input
                type="text"
                placeholder="First name"
                aria-label="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Email address"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Sign Up</button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
