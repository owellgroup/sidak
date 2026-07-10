import { NavLink } from 'react-router-dom';
import './Footer.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about-us', label: 'About Us' },
  { to: '/our-work', label: 'Our Work' },
  { to: '/team', label: 'Team' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <img src="/assets/logo.png" alt="SidaKhoen Media & Events" className="footer__logo" />
          <p className="footer__tagline">
            Namibia&apos;s premier multimedia production company — building capacity in the
            creative industry since 2011.
          </p>
        </div>

        <div className="footer__column">
          <h3 className="footer__heading">Quick Links</h3>
          <nav className="footer__nav">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className="footer__link">
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="footer__column">
          <h3 className="footer__heading">Contact</h3>
          <address className="footer__contact">
            <p>ERF 3990, Akureyri Street</p>
            <p>Otjomuise, Windhoek</p>
            <a href="tel:+246814712964" className="footer__link">
              +246 81 47 12 964
            </a>
            <a href="mailto:info@sidakhoenmedia.com" className="footer__link">
              info@sidakhoenmedia.com
            </a>
            <a
              href="https://www.sidakhoenmedia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
            >
              www.sidakhoenmedia.com
            </a>
          </address>
        </div>
      </div>

      <div className="footer__bottom">
        <p>&copy; {year} SidaKhoen Media & Events cc. All rights reserved.</p>
      </div>
    </footer>
  );
}
