import PhotoPlaceholder from './PhotoPlaceholder.jsx';
import { restaurant } from '../data.js';

export default function HeroSection() {
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <div className="eyebrow">Wood-fired kitchen · IBADAN </div>
          <h1 className="hero__title">
            {restaurant.heroTitleStart} <span>{restaurant.heroTitleAccent}</span>
          </h1>
          <p className="hero__text">{restaurant.heroText}</p>
          <div className="hero__actions">
            <a href="#story" className="btn btn--primary btn--lg">
              Our story
            </a>
            <a href="#visit" className="btn btn--ghost btn--lg">
              Visit us
            </a>
          </div>
        </div>

        <div className="hero__media">
          <PhotoPlaceholder
            src="https://i.pinimg.com/736x/90/58/d7/9058d7c57a5d1008a46add450458d96e.jpg"
            alt="Salt and Ember wood-fired dishes"
            className="photo--tall"
          />
        </div>
      </div>
    </section>
  );
}
