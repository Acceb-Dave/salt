import PhotoPlaceholder from './PhotoPlaceholder.jsx';
import SectionHeading from './SectionHeading.jsx';
import { restaurant, images, galleryTiles } from '../data.js';

export default function GallerySection() {
  return (
    <section id="gallery" className="gallery">
      <div className="container gallery__inner">
        <div className="gallery__header">
          <SectionHeading eyebrow="Gallery" title="A look inside" />
          <a href="#instagram" className="btn btn--ghost">
            Follow us {restaurant.name}
          </a>
        </div>

        <div className="gallery__grid">
          {galleryTiles.map((tile, index) => (
            <div
              key={tile.label}
              className={`gallery__tile${tile.wide ? ' gallery__tile--wide' : ''}`}
            >
              {index === galleryTiles.length - 1 && images.galleryVideo ? (
                <video
                  className="gallery__video"
                  src={images.galleryVideo}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="Gallery video"
                />
              ) : (
                <PhotoPlaceholder
                  src={images.gallery[index]}
                  alt={tile.label}
                  label={tile.label}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
