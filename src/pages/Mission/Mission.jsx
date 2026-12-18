import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './Mission.css';

const WORK = [
  {
    title: 'Accountability',
    text: 'The America First Index scores every Republican in Congress from 1 to 100 on trade, manufacturing, immigration, and financial accountability. We publish the scores so primary voters can see who votes the way they campaigned.',
  },
  {
    title: 'Organizing',
    text: 'We organize in congressional districts: events, volunteers, and turnout. Members of Congress respond to constituents who show up, call, and vote in primaries.',
  },
  {
    title: 'Policy',
    text: 'We work with people who know the industries and the regulations to write policy that is realistic, explainable to voters, and passable in Congress.',
  },
];

export default function Mission() {
  return (
    <>
      <Header backLink="/" backLabel="Home" />

      <main className="mission-page">
        <div className="page-hero">
          <p className="lbl">Our Mission</p>
          <h1>Turn America First support into America First votes.</h1>
        </div>

        <section className="prose">
          <h2>How We Work</h2>
          <div className="work-list">
            {WORK.map((w) => (
              <div key={w.title} className="work-item">
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="prose">
          <h2>What We Are</h2>
          <p>
            New American System is a 501(c)(4) advocacy organization. We are not
            a PAC and we don&rsquo;t write checks to candidates. We publish data,
            organize voters, and push for policy.
          </p>
        </section>

        <div className="page-cta">
          <h2>Want to help?</h2>
          <Link to="/#join" className="btn btn-gold">Sign Up</Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
