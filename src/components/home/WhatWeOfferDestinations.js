import kiliPhoto from '../../assets/images/destinations/kilimanjaro-2.jpg';
import { destinations } from '../../data/destinations.js';

const glance = [
  ['Summit', 'Uhuru Peak · 5,895 m'],
  ['Kibo cone', '19,340 ft / 5,895 m'],
  ['Mawenzi cone', '16,896 ft / 5,149 m'],
  ['Shira cone', '13,000 ft / 3,962 m'],
  ['Type', 'Dormant stratovolcano'],
  ['Location', 'Kilimanjaro N.P., Tanzania'],
  ['Trek length', '5–9 days, non-technical'],
];

const whyUs = [
  {
    title: 'We run every climb ourselves',
    points: [
      'Our own guides, cooks and porters',
      'Private departures or small groups, on your dates',
    ],
  },
  {
    title: 'Safety we never cut corners on',
    points: [
      'Wilderness First Responder-certified guides',
      'Pulse and blood-oxygen checked twice daily',
      'Bottled oxygen and full medical kit carried',
      'Acclimatisation-first routes — never rushed',
    ],
  },
  {
    title: 'Communication without barriers',
    points: [
      'Briefings in ASL, BSL, TSL & International Sign',
      'Visual trail signals and written summit plans',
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
          <p class="offer-split__eyebrow">About the mountain</p>
          <h2 id="what-we-offer-heading">Climbing Kilimanjaro</h2>
          <p class="offer-split__body">
            Hiking Mount Kilimanjaro is a <strong>non-technical, high-altitude trek</strong> to Uhuru Peak at
            5,895 m (19,341 ft) — Africa’s highest point, the world’s largest free-standing mountain and one of
            the Seven Summits. Most climbs take 5–9 days, depending on route and acclimatisation.
          </p>
          <p class="offer-split__body">
            Kilimanjaro is a giant stratovolcano of three cones: <strong>Kibo</strong>, <strong>Mawenzi</strong>
            and <strong>Shira</strong>. Mawenzi and Shira are extinct; Kibo is dormant. Its glaciers have shrunk
            over 80% since 1912 — see them while you still can.
          </p>

          <h3 class="offer-split__subhead">The mountain at a glance</h3>
          <dl class="offer-split__glance">
            ${glance.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
          </dl>

          <div class="offer-split__who">
            <h3 class="offer-split__subhead">Who can climb Kilimanjaro?</h3>
            <p class="offer-split__body">
              Anyone from children over 10 to climbers in their 60s and 70s. The real challenge is altitude and
              the rate of ascent — and we’ll be with you, signing every step of the way.
            </p>
          </div>
        </div>

        <div class="offer-split__right">
          <div class="offer-split__intro">
            <div class="offer-split__intro-copy">
              <p class="offer-split__eyebrow">Why climb with us</p>
              <h3 class="offer-split__why-title">A Tanzanian team that runs every climb itself</h3>
              <ul class="offer-split__why" role="list">
                ${whyUs
                  .map(
                    (group) => `
                  <li>
                    <strong>${group.title}</strong>
                    <ul role="list">
                      ${group.points.map((pt) => `<li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg><span>${pt}</span></li>`).join('')}
                    </ul>
                  </li>`,
                  )
                  .join('')}
              </ul>
              <a class="offer-split__cta" href="#booking-request">Plan My Climb</a>
            </div>
            <div class="offer-split__map-wrap">
              ${africaMapSvg}
            </div>
          </div>

          <figure class="offer-split__photo">
            <img
              src="${kiliPhoto}"
              alt="Climbers on the trail toward the snow-capped summit of Mount Kilimanjaro."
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
