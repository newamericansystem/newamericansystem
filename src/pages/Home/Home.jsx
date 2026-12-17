import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/Footer';
import './Home.css';

const STEPS = [
  {
    name: 'Proposal',
    text: 'We work with industry experts, economists, and legal drafters to turn America First priorities like reshoring manufacturing, trade enforcement, and border security into model legislation. Each proposal comes with bill text, a plain-language summary, and the data behind it.',
  },
  {
    name: 'Bill',
    text: 'We bring that bill text to members of Congress and state legislators ready to sponsor it. States often move faster than Washington, and a law that works in one state becomes the model for others.',
  },
  {
    name: 'Law',
    text: 'We organize voters in the districts that decide the vote: calls to offices, testimony at hearings, and turnout in primaries. Then the America First Index shows exactly who voted for it and who didn’t.',
  },
];

function Process() {
  const ref = useRef(null);
  const [active, setActive] = useState(-1);
  const [seen, setSeen] = useState(-1);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const items = ref.current?.querySelectorAll('.step');
      if (!items) return;
      const vh = window.innerHeight;
      let hit = -1;
      items.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.6 && r.bottom > vh * 0.4) hit = i;
      });
      setActive((cur) => {
        if (hit !== -1) return hit;
        // Between boxes: keep the last one lit until it leaves the screen.
        if (cur === -1) return -1;
        const r = items[cur].getBoundingClientRect();
        return r.bottom < 0 || r.top > vh ? -1 : cur;
      });
      if (hit !== -1) setSeen((s) => Math.max(s, hit));
    }
    function onScroll() { if (!frame) frame = requestAnimationFrame(update); }
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol className="process" ref={ref}>
      {STEPS.map((s, i) => (
        <li
          key={s.name}
          className={`step${i <= seen ? ' in' : ''}${i === active ? ' lit' : ''}`}
        >
          <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
          <h3>{s.name}</h3>
          <p>{s.text}</p>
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
          New American System is a 501(c)(4) advocacy group organizing voters
          to hold Congress to the America First agenda.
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
          <Link to="/mission" className="text-link">How we work &rarr;</Link>
        </div>
      </section>

      <section className="sec" id="index">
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
