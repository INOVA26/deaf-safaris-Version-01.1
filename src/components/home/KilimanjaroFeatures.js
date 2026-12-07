import kilimanjaroPhoto from '../../assets/images/kilimanjaro.jpg';

const zones = [
  { alt: '1,800 m', label: 'Rainforest', step: 1 },
  { alt: '3,000 m', label: 'Moorland', step: 2 },
  { alt: '4,600 m', label: 'Alpine Desert', step: 3 },
  { alt: '5,895 m', label: 'Uhuru Peak', step: 4 },
];

const routes = [
  {
    name: 'Lemosho Route',
    days: '7–8 Days',
    badge: 'Top Acclimatization',
    style: 'Western Shira Plateau · Camping',
    acclimLabel: 'Excellent',
    acclimPct: 95,
    summary:
      'Scenic western approach with an ideal “climb high, sleep low” profile and quiet early wilderness trails.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Machame Route',
    days: '6–7 Days',
    badge: 'Most Popular',
    style: 'Whiskey Trail · Barranco Wall',
    acclimLabel: 'Strong',
    acclimPct: 86,
    summary:
      'Dramatic southern landscapes across five climate zones — 7 days recommended for confident acclimatization.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Marangu Route',
    days: '5–6 Days',
    badge: 'From $1,850',
    style: 'Mountain Huts · Gentle Slope',
    acclimLabel: 'Hut Comfort',
    acclimPct: 76,
    summary:
      'The only Kilimanjaro route with shared A-frame sleeping huts; 6 days gives extra time to adapt safely.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Rongai Route',
    days: '6–7 Days',
    badge: 'Quiet & Dry',
    style: 'Northern Flank · Remote Trail',
    acclimLabel: 'Steady',
    acclimPct: 82,
    summary:
      'Approaches from the drier northern slopes near Kenya — peaceful trails ideal during wetter seasons.',
    href: '#place-kilimanjaro',
  },
];

const safetyPillars = [
  {
    title: 'WFR-Certified Signing Guides',
    copy: 'Licensed leaders fluent in ASL, BSL, TSL & International Sign.',
    icon: `<path d="M12 3 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>`,
  },
  {
    title: '2× Daily Health Checks',
    copy: 'Morning & evening pulse oximeter altitude monitoring.',
    icon: `<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>`,
  },
  {
    title: 'Emergency Oxygen Carried',
    copy: 'Supplemental oxygen, medical kit & stretcher on every climb.',
    icon: `<rect x="8" y="6" width="8" height="15" rx="3"/><path d="M10 6V4h4v2"/><path d="M12 11v5M9.5 13.5h5"/>`,
  },
  {
    title: 'Pole-Pole Visual Pacing',
    copy: 'Unhurried ascent, visual trail cues & 3–4L daily hydration.',
    icon: `<path d="m3 19 6.5-11 4.5 7 3-4.5L21 19H3Z"/><path d="m8.2 11.5 2.1 1.7 2.2-1.7"/>`,
  },
];

export function KilimanjaroFeatures() {
  return `
    <section
      id="kilimanjaro-guide"
      class="kili-section"
      aria-labelledby="kili-section-heading"
    >
      <div class="kili-section__inner">
        <div class="kili-banner">
          <img
            class="kili-banner__bg"
            src="${kilimanjaroPhoto}"
            alt="High-altitude expedition camp beneath the snow-covered summit of Mount Kilimanjaro."
            width="1440"
            height="860"
            loading="lazy"
            decoding="async"
          />
          <div class="kili-banner__scrim" aria-hidden="true"></div>
          <div class="kili-banner__grain" aria-hidden="true"></div>

          <div class="kili-banner__content">
            <p class="kili-banner__kicker">Roof of Africa · 5,895 m</p>
            <h2 id="kili-section-heading">
              Climb Mount Kilimanjaro — Guided in Your Sign Language
            </h2>
            <p class="kili-banner__lead">
              Summit Uhuru Peak safely with our Deaf-friendly Arusha mountain crew, proven
              acclimatization schedules, and clear visual briefings from trailhead to summit night.
            </p>
            <div class="kili-banner__actions">
              <a class="kili-cta" href="#booking-request">Plan My Kilimanjaro Climb</a>
              <a class="kili-cta kili-cta--glass" href="#place-kilimanjaro">
                Explore Route Guide
              </a>
            </div>
          </div>

          <ol class="kili-zones" aria-label="Kilimanjaro altitude zones">
            ${zones
              .map(
                (z, i) => `
              <li class="kili-zones__item${i === zones.length - 1 ? ' is-summit' : ''}">
                <span class="kili-zones__step" aria-hidden="true">0${z.step}</span>
                <strong>${z.alt}</strong>
                <span>${z.label}</span>
              </li>
            `,
              )
              .join('')}
          </ol>
        </div>

        <div class="kili-routes">
          <div class="kili-routes__head">
            <div>
              <p class="kili-routes__eyebrow">Choose Your Ascent</p>
              <h3>Compare Kilimanjaro Routes</h3>
            </div>
            <p class="kili-routes__sub">
              Longer 6–8 day itineraries allow gradual altitude adaptation and stronger summit readiness.
            </p>
          </div>

          <div class="kili-routes__grid">
            ${routes
              .map(
                (route) => `
              <article class="kili-route-card">
                <div class="kili-route-card__top">
                  <span class="kili-route-card__badge">${route.badge}</span>
                  <span class="kili-route-card__days">${route.days}</span>
                </div>
                <h4><a href="${route.href}">${route.name}</a></h4>
                <p class="kili-route-card__style">${route.style}</p>
                <p class="kili-route-card__summary">${route.summary}</p>
                <div class="kili-route-card__meter" aria-label="Acclimatization profile: ${route.acclimLabel}">
                  <div class="kili-route-card__meter-meta">
                    <span>Acclimatization</span>
                    <strong>${route.acclimLabel}</strong>
                  </div>
                  <div class="kili-route-card__meter-track" aria-hidden="true">
                    <span style="width: ${route.acclimPct}%"></span>
                  </div>
                </div>
                <a class="kili-route-card__link" href="${route.href}">View Route Details</a>
              </article>
            `,
              )
              .join('')}
          </div>
        </div>

        <div class="kili-safety">
          <ul class="kili-safety__grid" role="list">
            ${safetyPillars
              .map(
                ({ title, copy, icon }) => `
              <li class="kili-safety__item">
                <span class="kili-safety__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" focusable="false">${icon}</svg>
                </span>
                <div>
                  <h4>${title}</h4>
                  <p>${copy}</p>
                </div>
              </li>
            `,
              )
              .join('')}
          </ul>
        </div>
      </div>
    </section>
  `;
}
