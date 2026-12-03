import { useState } from 'react';
import { restaurant, navLinks } from '../data.js';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#top" className="brand" onClick={closeMenu}>
          <span>{restaurant.name}</span>
        </a>

        <ul id="primary-nav" className={`navbar__links${isOpen ? ' is-open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <a href="#visit" className="btn btn--primary navbar__cta">
            Plan a visit
          </a>
          <button
            type="button"
            className="btn btn--ghost navbar__toggle"
            aria-expanded={isOpen}
            aria-controls="primary-nav"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  );
}
