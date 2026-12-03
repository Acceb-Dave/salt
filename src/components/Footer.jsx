import { restaurant, footerColumns } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="brand">
              <span>{restaurant.name}</span>
            </div>
            <p>
              {restaurant.tagline} {restaurant.city}.
            </p>
          </div>

          <div className="footer__columns">
            {footerColumns.map((column) => (
              <nav key={column.title} className="footer__column" aria-label={column.title}>
                <h3>{column.title}</h3>
                {column.links.map((link) => (
                  <a key={link.label} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </nav>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {restaurant.name}. All rights reserved.
          </span>
          <div className="footer__legal">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
