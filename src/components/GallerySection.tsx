import { useEffect, useState } from 'react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/stages';
import { useReveal } from '../hooks/useReveal';
import { Icon } from './Icon';

export function GallerySection() {
  const { ref, visible } = useReveal<HTMLElement>();
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section id="galleria" ref={ref} className={`section reveal ${visible ? 'is-visible' : ''}`}>
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Stage 01 · Reparalotodo
            </span>
            <h2 className="section-title">
              Galleria <span className="italic-accent">tecnica</span>
            </h2>
            <p className="section-desc">
              Fotografie e schemi raccolti al banco di laboratorio durante le attività di diagnostica hardware e smontaggio.
            </p>
          </div>
        </div>

        <div className="gallery-grid">
          {GALLERY_PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              className="gallery-card"
              onClick={() => setSelected(photo)}
              aria-label={`Apri immagine ingrandita: ${photo.title}`}
            >
              <div className="gallery-media-wrap">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="gallery-img"
                />
                <span className="gallery-expand-badge" aria-hidden="true">
                  <Icon name="expand" size={15} />
                </span>
              </div>

              <div className="gallery-body">
                <div className="gallery-title">{photo.title}</div>
                <p className="gallery-caption">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <img
              src={selected.src}
              alt={selected.alt}
              width={selected.width}
              height={selected.height}
              className="lightbox-media"
            />
            <div className="lightbox-footer">
              <div>
                <div className="gallery-title">{selected.title}</div>
                <p className="gallery-caption">{selected.caption}</p>
              </div>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setSelected(null)}
                aria-label="Chiudi anteprima"
              >
                <Icon name="close" size={16} />
                <span>Chiudi</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
