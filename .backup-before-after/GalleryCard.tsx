import type { Artwork } from "../types/artwork";

type GalleryCardProps = {
  artwork: Artwork;
  size: "lg" | "md" | "sm";
};

export function GalleryCard({ artwork, size }: GalleryCardProps) {
  return (
    <article
      className={`home-gallery-slide glass-border home-gallery-slide--${size}`}
      role="listitem"
    >
      <img
        className="home-gallery-image"
        src={artwork.image}
        alt={artwork.title}
        draggable={false}
        loading="lazy"
      />
      <div className="home-gallery-info">
        <p className="home-gallery-info-year">{artwork.year}</p>
        <h3 className="home-gallery-info-title">{artwork.title}</h3>
        <p className="home-gallery-info-artist">por {artwork.artist}</p>
      </div>
    </article>
  );
}
