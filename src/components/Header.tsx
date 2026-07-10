import { NavLink } from 'react-router-dom';
import { useBookModal } from '../context/BookModalContext';
import './Header.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about-us', label: 'About Us' },
  { to: '/our-work', label: 'Our Work' },
  { to: '/team', label: 'Team' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const { openBookModal } = useBookModal();

  return (
    <header className="header">
      <div className="header__inner">
        <NavLink to="/" className="header__logo">
          <img src="/assets/logo.png" alt="Sida Khoen Media & Events" />
        </NavLink>

        <nav className="header__nav">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `header__nav-link${isActive ? ' header__nav-link--active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button type="button" className="header__book-btn btn-book" onClick={openBookModal}>
          Book
        </button>
      </div>
    </header>
  );
}
