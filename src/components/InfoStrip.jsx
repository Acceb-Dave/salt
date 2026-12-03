import { restaurant } from '../data.js';

export default function InfoStrip() {
  const items = [
    { label: 'Open', value: '24/7' },
    { label: 'Restaurant', value: restaurant.name },
    { label: 'City', value: 'Ibadan' },
  ];

  return (
    <section id="visit" className="info-strip" aria-label="Opening hours and contact">
      <div className="container">
        <div className="info-strip__grid">
          {items.map((item) => (
            <div key={item.label} className="info-strip__item">
              <div className="info-strip__label">{item.label}</div>
              <div className="info-strip__value">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
