import leopardCutout from '../../assets/images/brand-icons/leopard-cutout.png';
import kiliPhoto1 from '../../assets/images/destinations/kilimanjaro-1.jpg';
import kiliPhoto2 from '../../assets/images/destinations/kilimanjaro-2.jpg';
import kiliPhoto3 from '../../assets/images/destinations/kilimanjaro-3.jpg';
import kiliCampPhoto from '../../assets/images/kilimanjaro.jpg';

const routes = [
  {
    id: 'lemosho',
    shortName: 'Lemosho',
    name: 'Lemosho Route',
    badge: 'Best Acclimatization',
    duration: '7–8 Days',
    stay: 'Expedition Tents',
    profile: 'Climb High, Sleep Low',
    startAlt: '2,100 m',
    highCamp: '4,673 m',
    summit: '5,895 m',
    image: kiliPhoto1,
    alt: 'Snow-capped slopes of Mount Kilimanjaro along the scenic Lemosho approach.',
    summary:
      'Approaching from the remote western Shira Plateau, Lemosho offers sweeping panoramic views, quieter early trails, and the most gradual altitude profile on the mountain.',
    highlights: [
      'Crosses five distinct climate zones from rainforest to arctic glaciers',
      'Extra acclimatization days via Lava Tower (4,630 m) before summit night',
      'WFR-certified signing guides, 2× daily oximeter checks & emergency oxygen',
    ],
  },
  {
    id: 'machame',
    shortName: 'Machame',
    name: 'Machame Route',
    badge: 'Most Popular',
    duration: '6–7 Days',
    stay: 'Expedition Tents',
    profile: 'Whiskey Trail · Scenic',
    startAlt: '1,800 m',
    highCamp: '4,673 m',
    summit: '5,895 m',
    image: kiliPhoto2,
    alt: 'Dramatic alpine ridge and glaciers on Mount Kilimanjaro’s Machame Route.',
    summary:
      'Known as the Whiskey Route, Machame winds up the dramatic southern slopes past Shira Camp and the iconic Barranco Wall — best done over 7 days for strong summit readiness.',
    highlights: [
      'Iconic Barranco Wall scramble with breathtaking views of Kibo’s southern icefields',
      'Natural walk-high, sleep-low stages built into the 7-day itinerary',
      'WFR-certified signing guides, 2× daily oximeter checks & emergency oxygen',
    ],
  },
  {
    id: 'marangu',
    shortName: 'Marangu',
    name: 'Marangu Route',
    badge: 'Mountain Huts · From $1,850',
    duration: '5–6 Days',
    stay: 'A-Frame Huts',
    profile: 'Gentle Southeastern Slope',
    startAlt: '1,860 m',
    highCamp: '4,703 m',
    summit: '5,895 m',
    image: kiliCampPhoto,
    alt: 'High-altitude camp beneath Mount Kilimanjaro’s snow-covered summit.',
    summary:
      'Kilimanjaro’s classic route and the only trail with shared A-frame sleeping huts, dining halls, and a gradual slope — 6 days includes an extra acclimatization day at Horombo Hut.',
    highlights: [
      'Sleep in sheltered A-frame mountain huts instead of tents every night',
      'Gradual southeastern trail ideal for first-time high-altitude trekkers',
      'WFR-certified signing guides, 2× daily oximeter checks & emergency oxygen',
    ],
  },
  {
    id: 'rongai',
    shortName: 'Rongai',
    name: 'Rongai Route',
    badge: 'Quiet & Dry',
    duration: '6–7 Days',
    stay: 'Expedition Tents',
    profile: 'Remote Northern Flank',
    startAlt: '1,950 m',
    highCamp: '4,703 m',
    summit: '5,895 m',
    image: kiliPhoto3,
    alt: 'Quiet alpine wilderness trail ascending Mount Kilimanjaro from the north.',
    summary:
      'The only route approaching from the drier northern slopes near the Kenyan border, offering peaceful wilderness trails, fewer crowds, and wide views across Amboseli.',
    highlights: [
      'Lowest rainfall on the mountain — ideal during shoulder and wetter months',
      'Peaceful northern approach descending via the scenic Marangu trail',
      'WFR-certified signing guides, 2× daily oximeter checks & emergency oxygen',
    ],
  },
];

const checkSvg = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>`;

export function KilimanjaroFeatures() {
  const initial = routes[0];
  return `
    <section
      id="kilimanjaro-guide"
      class="kili-section"
      aria-labelledby="kili-section-heading"
    >
      <div class="kili-section__inner">
        <div class="kili-strip">
          <div class="kili-strip__photo" aria-hidden="true">
            <img
              src="${leopardCutout}"
              alt=""
              width="339"
              height="360"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="kili-strip__copy">
            <h2 id="kili-section-heading">
              <span>Mount Kilimanjaro</span> Expeditions
            </h2>
            <p class="kili-strip__sub">
              ROOF OF AFRICA · 5,895 M · WFR SIGNING GUIDES · OXYGEN ON EVERY CLIMB
            </p>
          </div>
        </div>

        <div class="kili-explorer-wrap">
          <div class="kili-explorer__header">
            <div>
              <p class="kili-explorer__eyebrow">Interactive Route Guide</p>
              <h3>Choose Your Kilimanjaro Ascent</h3>
            </div>
            <div class="kili-tabs" role="tablist" aria-label="Kilimanjaro climbing routes">
              ${routes
                .map(
                  (route, idx) => `
                <button
                  type="button"
                  role="tab"
                  class="kili-tab${idx === 0 ? ' is-active' : ''}"
                  data-kili-tab="${route.id}"
                  aria-selected="${idx === 0}"
                >
                  <span>${route.shortName}</span>
                  <small>${route.duration}</small>
                </button>
              `,
                )
                .join('')}
            </div>
          </div>

          <div class="kili-explorer" data-kili-explorer>
            <figure class="kili-explorer__visual">
              <img
                data-kili-img
                src="${initial.image}"
                alt="${initial.alt}"
                width="820"
                height="640"
                loading="lazy"
                decoding="async"
              />
              <span class="kili-explorer__scrim" aria-hidden="true"></span>
              <span class="kili-explorer__badge" data-kili-badge>${initial.badge}</span>

              <figcaption class="kili-elevation">
                <svg class="kili-elevation__curve" viewBox="0 0 360 44" fill="none" aria-hidden="true">
                  <path d="M4 38 C 68 34, 118 22, 185 20 C 235 19, 275 10, 354 5" stroke="url(#kiliGoldGrad)" stroke-width="2.2" stroke-linecap="round"/>
                  <defs>
                    <linearGradient id="kiliGoldGrad" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stop-color="#e4be84" stop-opacity="0.5"/>
                      <stop offset="100%" stop-color="#fbe094"/>
                    </linearGradient>
                  </defs>
                  <circle cx="8" cy="37" r="3.5" fill="#e4be84"/>
                  <circle cx="185" cy="20" r="3.5" fill="#e4be84"/>
                  <circle cx="352" cy="5.5" r="4.5" fill="#fbe094"/>
                </svg>
                <div class="kili-elevation__points">
                  <div>
                    <span>Trailhead</span>
                    <strong data-kili-start>${initial.startAlt}</strong>
                  </div>
                  <div>
                    <span>Base Camp</span>
                    <strong data-kili-camp>${initial.highCamp}</strong>
                  </div>
                  <div class="is-summit">
                    <span>Uhuru Peak</span>
                    <strong data-kili-summit>${initial.summit}</strong>
                  </div>
                </div>
              </figcaption>
            </figure>

            <div class="kili-explorer__dossier">
              <h4 class="kili-explorer__name" data-kili-name>${initial.name}</h4>
              <p class="kili-explorer__summary" data-kili-summary>${initial.summary}</p>

              <dl class="kili-explorer__metrics">
                <div>
                  <dt>Duration</dt>
                  <dd data-kili-duration>${initial.duration}</dd>
                </div>
                <div>
                  <dt>Accommodation</dt>
                  <dd data-kili-stay>${initial.stay}</dd>
                </div>
                <div>
                  <dt>Trail Style</dt>
                  <dd data-kili-profile>${initial.profile}</dd>
                </div>
              </dl>

              <ul class="kili-explorer__highlights" data-kili-highlights role="list">
                ${initial.highlights
                  .map((item) => `<li>${checkSvg}<span>${item}</span></li>`)
                  .join('')}
              </ul>

              <div class="kili-explorer__actions">
                <a class="kili-cta" href="#booking-request">Plan This Route</a>
                <a class="kili-cta kili-cta--outline" href="#place-kilimanjaro">
                  Full Kilimanjaro Guide
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initKilimanjaroFeatures() {
  const root = document.querySelector('#kilimanjaro-guide');
  if (!root) return () => {};

  const tabs = [...root.querySelectorAll('[data-kili-tab]')];
  const img = root.querySelector('[data-kili-img]');
  const badge = root.querySelector('[data-kili-badge]');
  const name = root.querySelector('[data-kili-name]');
  const summary = root.querySelector('[data-kili-summary]');
  const duration = root.querySelector('[data-kili-duration]');
  const stay = root.querySelector('[data-kili-stay]');
  const profile = root.querySelector('[data-kili-profile]');
  const start = root.querySelector('[data-kili-start]');
  const camp = root.querySelector('[data-kili-camp]');
  const summit = root.querySelector('[data-kili-summit]');
  const highlights = root.querySelector('[data-kili-highlights]');

  const onClick = (event) => {
    const btn = event.target.closest('[data-kili-tab]');
    if (!btn) return;
    const route = routes.find((r) => r.id === btn.dataset.kiliTab);
    if (!route) return;

    tabs.forEach((t) => {
      const active = t === btn;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });

    if (img) {
      img.src = route.image;
      img.alt = route.alt;
    }
    if (badge) badge.textContent = route.badge;
    if (name) name.textContent = route.name;
    if (summary) summary.textContent = route.summary;
    if (duration) duration.textContent = route.duration;
    if (stay) stay.textContent = route.stay;
    if (profile) profile.textContent = route.profile;
    if (start) start.textContent = route.startAlt;
    if (camp) camp.textContent = route.highCamp;
    if (summit) summit.textContent = route.summit;
    if (highlights) {
      highlights.innerHTML = route.highlights
        .map((item) => `<li>${checkSvg}<span>${item}</span></li>`)
        .join('');
    }
  };

  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}
