import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/Footer';
import './Home.css';

const STEPS = [
  { name: 'Proposal', text: 'We work with industry experts to draft policy that is realistic and ready to file.' },
  { name: 'Bill', text: 'We get it into the hands of members of Congress who will introduce it.' },
  { name: 'Law', text: 'We organize voters in their districts until it passes.' },
];

function Process() {
  const ref = useRef(null);
  useEffect(() => {
    const items = ref.current?.querySelectorAll('.step') ?? [];
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
      }),
      { threshold: 0.4, rootMargin: '0px 0px -10% 0px' }
    );
    items.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <ol className="process" ref={ref}>
      {STEPS.map((s, i) => (
        <li key={s.name} className="step">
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
