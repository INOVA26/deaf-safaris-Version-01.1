import { galleryPhotos } from '../../data/galleryPhotos.js';
import { companyPhotos } from '../../data/companyPhotos.js';
import { escapeHtml } from '../../utils/escapeHtml.js';

const previewTiles = [
  {
    photo: companyPhotos.antelope,
    label: 'Wildlife & Plains',
  },
  {
    photo: companyPhotos.kilimanjaro,
    label: 'Kilimanjaro',
  },
  {
    photo: companyPhotos.tarangire,
    label: 'Tarangire',
  },
  {
    photo: galleryPhotos[0],
    label: 'Our Moments',
  },
];

export function GalleryResources() {
  return `<section class="tour-gallery tour-gallery--compact" id="gallery" aria-labelledby="gallery-heading">
    <div class="reference-container">
      <header class="tour-gallery__heading">
        <div>
          <p class="tour-gallery__script">A closer look at Tanzania</p>
          <h2 id="gallery-heading">Gallery From Our Tours</h2>
          <p>Wildlife encounters, mountain views, and shared moments — tap any photo to open the full gallery.</p>
        </div>
        <a class="button button--outline tour-gallery__all-btn" href="#photo-gallery">View all photographs <span aria-hidden="true">→</span></a>
      </header>
      <div class="tour-gallery__preview-grid">
        ${previewTiles
          .map(
            ({
              photo,
              label,
            }) => `<a class="tour-gallery__preview-card" href="#photo-gallery" aria-label="${escapeHtml(label)} — open full photo gallery">
              <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" width="640" height="480" loading="lazy" decoding="async" />
              <span class="tour-gallery__preview-label">${escapeHtml(label)}</span>
            </a>`,
          )
          .join('')}
      </div>
    </div>
  </section>`;
}
