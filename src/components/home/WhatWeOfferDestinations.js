import { destinations } from '../../data/destinations.js';

const shortNames = {
  kilimanjaro: 'Kilimanjaro',
  serengeti: 'Serengeti',
  ngorongoro: 'Ngorongoro',
  tarangire: 'Tarangire',
  arusha: 'Arusha NP',
  chemka: 'Chemka',
};

export function WhatWeOfferDestinations() {
  const featured = destinations.filter((place) => shortNames[place.id]);
  return `
    <section
      id="what-we-offer"
      class="lux-section lux-section--sand"
      aria-labelledby="what-we-offer-heading"
    >
      <div class="lux-container">
        <header class="lux-head">
          <p class="lux-script">Taking you to the places you want to see</p>
          <h2 id="what-we-offer-heading" class="lux-title">
            Iconic Destinations Across Tanzania
          </h2>
          <p class="lux-lead">
            From snow-capped Uhuru Peak to the endless plains of the Serengeti and turquoise
            springs near Arusha.
          </p>
        </header>

        <div class="lux-dest-strip">
          ${featured
            .map(
              (place) => `
            <a class="lux-dest-card" href="#place-${place.id}">
              <img
                src="${place.photos[0].src}"
                alt="${place.photos[0].alt}"
                width="420"
                height="580"
                loading="lazy"
                decoding="async"
              />
              <span class="lux-dest-card__label">${shortNames[place.id]}</span>
            </a>
          `,
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function initWhatWeOfferDestinations() {
  return () => {};
}
