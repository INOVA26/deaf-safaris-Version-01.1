import zebrasPhoto from '../../assets/images/serval-wildlife/zebras.jpg';
import { destinations } from '../../data/destinations.js';

const offerRows = [
  {
    icon: `<circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>`,
    lines: [
      'Private Wildlife Safaris',
      'Kilimanjaro Expeditions',
      'Deaf-Led Tours & Excursions',
    ],
  },
  {
    icon: `<circle cx="12" cy="7" r="2.75"/><path d="M7.5 19v-2a4.5 4.5 0 0 1 9 0v2"/><circle cx="5.5" cy="9.5" r="2"/><path d="M2.5 19v-1.5a3.5 3.5 0 0 1 4-3.45"/><circle cx="18.5" cy="9.5" r="2"/><path d="M21.5 19v-1.5a3.5 3.5 0 0 0-4-3.45"/>`,
    lines: [
      'Solo travellers, families & Deaf groups',
      'Honeymooners & wildlife photographers',
    ],
  },
  {
    icon: `<path d="M4 17c1.5-5 4-8 8-8s6.5 3 8 8"/><path d="M7 17v3M10.5 16v4M14 16v4M17 17v3"/><circle cx="12" cy="6" r="2"/>`,
    lines: ['Set departure safari packages', '100% Tailor-made private safaris'],
  },
  {
    icon: `<path d="M3 14h18v4H3z"/><path d="M5 14 7 9h9l3 5"/><circle cx="7" cy="18.5" r="1.75"/><circle cx="17" cy="18.5" r="1.75"/>`,
    lines: [
      'Private 4×4 Land Cruiser Safaris',
      'Fly-In Safaris',
      'Walking & Mountain Treks',
    ],
  },
];

const shortNames = {
  kilimanjaro: 'Kilimanjaro',
  serengeti: 'Serengeti',
  ngorongoro: 'Ngorongoro',
  tarangire: 'Tarangire',
  arusha: 'Arusha NP',
  chemka: 'Chemka',
  culture: 'Culture',
};

const africaMapSvg = `<svg class="offer-split__map" viewBox="0 0 180 190" width="168" height="178" fill="none" aria-hidden="true" focusable="false">
  <path
    d="M66 14c14-3 31 0 43 7 8 5 16 14 24 22 9 9 20 12 24 21 4 10-3 22-8 31-6 10-12 21-15 33-3 11-5 24-13 33-7 8-17 15-26 14-8-1-12-10-15-18-4-11-6-23-10-34-4-10-11-18-17-27-8-11-19-16-24-27-5-11-3-25 4-35 7-10 19-17 33-20Z"
    fill="#505250"
  />
  <g transform="translate(132, 92)">
    <polygon
      points="0,-24 4.5,-6 22,-13 8,0 24,10 5,7 9,24 -1,9 -15,21 -7,4 -24,-2 -6,-5 -13,-21 -1,-8"
      fill="#efc457"
    />
  </g>
</svg>`;

export function WhatWeOfferDestinations() {
  return `
    <section
      id="what-we-offer"
      class="offer-destinations"
      aria-labelledby="what-we-offer-heading"
    >
      <div class="offer-split">
        <div class="offer-split__left">
          <h2 id="what-we-offer-heading">What we offer</h2>

          <ul class="offer-split__list" role="list">
            ${offerRows
              .map(
                (row) => `
              <li class="offer-split__row">
                <span class="offer-split__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" focusable="false">${row.icon}</svg>
                </span>
                <div class="offer-split__lines">
                  ${row.lines.map((line) => `<span>${line}</span>`).join('')}
                </div>
              </li>
            `,
              )
              .join('')}
            <li class="offer-split__row">
              <span class="offer-split__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" focusable="false">
                  <path d="M9 3c3-1 6 1 8 4 2 2 4 3 3 6-1 3-3 5-4 8-1 2-3 2-4 0-1-3-2-5-4-7-2-2-4-3-4-6 0-3 2-4 5-5Z"/>
                </svg>
              </span>
              <div class="offer-split__lines">
                <span class="offer-split__group-label">Northern Circuit:</span>
                <span class="offer-split__links">
                  <a href="#place-serengeti">Serengeti</a>,
                  <a href="#place-ngorongoro">Ngorongoro</a>,
                  <a href="#place-tarangire">Tarangire</a>,
                  <a href="#place-kilimanjaro">Kilimanjaro</a>,
                  <a href="#place-arusha">Arusha NP</a>
                </span>
                <span class="offer-split__group-label offer-split__group-label--gap">Local Gems:</span>
                <span class="offer-split__links">
                  <a href="#place-chemka">Chemka Hot Springs</a>,
                  <a href="#place-culture">Cultural Heritage</a>
                </span>
              </div>
            </li>
          </ul>
        </div>

        <div class="offer-split__right">
          <div class="offer-split__intro">
            <div class="offer-split__intro-copy">
              <p>
                As a Deaf-led local safari operator based in Arusha, <strong>we guide travellers face-to-face</strong> in ASL, BSL, TSL, and International Sign.
              </p>
              <p>
                <strong>You’re in expert hands.</strong> Whether you’re planning a once-in-a-lifetime Serengeti safari, a family getaway, or a Kilimanjaro summit — we’ll craft the ideal itinerary just for you.
              </p>
              <a class="offer-split__cta" href="#safari-planner">Build Your Safari</a>
            </div>
            <div class="offer-split__map-wrap">
              ${africaMapSvg}
            </div>
          </div>

          <figure class="offer-split__photo">
            <img
              src="${zebrasPhoto}"
              alt="Wild zebras standing across the open green plains of Tanzania."
              width="900"
              height="560"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </div>

      <div class="dest-showcase dest-showcase--home">
        <header class="dest-showcase__head">
          <p class="dest-showcase__script">Taking you to the places you want to see</p>
          <h2 class="dest-showcase__title">The <strong>best safari destinations</strong> in Tanzania</h2>
        </header>

        <div class="dest-showcase__viewport">
          <button
            type="button"
            class="dest-showcase__arrow dest-showcase__arrow--prev"
            data-home-dest-prev
            aria-label="Previous Tanzania destinations"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>

          <div class="dest-showcase__strip" data-home-dest-strip tabindex="0" aria-label="Best safari destinations in Tanzania">
            ${destinations
              .map((place) => {
                const photo = place.photos?.[0];
                const label = shortNames[place.id] || place.name;
                return `
                  <a class="dest-showcase__panel" href="#place-${place.id}">
                    ${
                      photo
                        ? `<img src="${photo.src}" alt="${photo.alt}" width="520" height="720" loading="lazy" decoding="async" />`
                        : ''
                    }
                    <span class="dest-showcase__scrim" aria-hidden="true"></span>
                    <span class="dest-showcase__label">${label}</span>
                  </a>
                `;
              })
              .join('')}
          </div>

          <button
            type="button"
            class="dest-showcase__arrow dest-showcase__arrow--next"
            data-home-dest-next
            aria-label="Next Tanzania destinations"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </section>
  `;
}

export function initWhatWeOfferDestinations() {
  const strip = document.querySelector('[data-home-dest-strip]');
  const prevBtn = document.querySelector('[data-home-dest-prev]');
  const nextBtn = document.querySelector('[data-home-dest-next]');
  if (!strip || !prevBtn || !nextBtn) return () => {};

  const onPrev = () => strip.scrollBy({ left: -340, behavior: 'smooth' });
  const onNext = () => strip.scrollBy({ left: 340, behavior: 'smooth' });
  prevBtn.addEventListener('click', onPrev);
  nextBtn.addEventListener('click', onNext);

  return () => {
    prevBtn.removeEventListener('click', onPrev);
    nextBtn.removeEventListener('click', onNext);
  };
}
