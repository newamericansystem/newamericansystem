import './Footer.css';

export default function Footer() {
  return (
    <footer className="ft">
      <p>&copy; {new Date().getFullYear()} New American System &middot; 501(c)(4)</p>
    </footer>
  );
}
