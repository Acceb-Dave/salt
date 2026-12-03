import PhotoPlaceholder from './PhotoPlaceholder.jsx';
import SectionHeading from './SectionHeading.jsx';
import { restaurant, storyValues } from '../data.js';

export default function StorySection() {
  return (
    <section id="story" className="story">
      <div className="container story__inner">
        <div className="story__media">
          <PhotoPlaceholder
            src="https://i.pinimg.com/1200x/e9/76/d3/e976d3b0e7fbe80102c5c41b1e9a60b4.jpg"
            alt="Food cooked over an open fire"
            className="photo--portrait"
          />
        </div>

        <div className="story__copy">
          <SectionHeading eyebrow="Our story" title="Simple food, cooked slowly over real fire" />
          <p className="story__text">{restaurant.story}</p>
          <ul className="story__values">
            {storyValues.map((value) => (
              <li key={value.title} className="story__value">
                <span className="story__dot" aria-hidden="true" />
                <div>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
