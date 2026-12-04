import kilimanjaroPhoto from '../../assets/images/kilimanjaro.jpg';

const routes = [
  {
    name: 'Lemosho Route',
    days: '7–8 Days',
    badge: 'Highest Success',
    style: 'Scenic Camping',
    summary:
      'Approaches from the remote western Shira Plateau with a natural “climb high, sleep low” profile and lower early crowds.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Machame Route',
    days: '6–7 Days',
    badge: 'Most Popular',
    style: 'Whiskey Trail',
    summary:
      'Iconic southern trail across five climate zones and the Barranco Wall — best over 7 days for strong altitude acclimatization.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Marangu Route',
    days: '5–6 Days',
    badge: 'Mountain Huts',
    style: 'From $1,850',
    summary:
      'The only Kilimanjaro route with shared A-frame sleeping huts and a gradual southeastern slope; 6 days recommended for summit success.',
    href: '#place-kilimanjaro',
  },
  {
    name: 'Rongai Route',
    days: '6–7 Days',
    badge: 'Quiet & Dry',
    style: 'Northern Flank',
    summary:
      'Ascends from the drier northern slopes near the Kenyan border — peaceful wilderness trails and ideal during wetter months.',
    href: '#place-kilimanjaro',
  },
];

const safetyPillars = [
  {
    title: 'WFR-Certified Signing Guides',
    copy: 'Licensed mountain leaders fluent in ASL, BSL, TSL, and International Sign.',
    icon: `<path d="M12 3 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>`,
  },
  {
    title: 'Twice-Daily Health Checks',
    copy: 'Morning and evening pulse oximeter readings to monitor altitude adaptation.',
    icon: `<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>`,
  },
  {
    title: 'Emergency Oxygen Carried',
    copy: 'Supplemental oxygen cylinders, medical kit, and stretcher on every ascent.',
    icon: `<rect x="8" y="6" width="8" height="15" rx="3"/><path d="M10 6V4h4v2"/><path d="M12 11v5M9.5 13.5h5"/>`,
  },
  {
    title: 'Pole-Pole Visual Pacing',
    copy: 'Unhurried acclimatization pace, clear visual trail signals, and 3–4L daily hydration.',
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
        <div class="kili-hero">
          <div class="kili-hero__content">
            <p class="kili-hero__kicker">Roof of Africa · 5,895 m</p>
            <h2 id="kili-section-heading">
              Climb Mount Kilimanjaro — Guided in Your Sign Language
            </h2>
            <p class="kili-hero__lead">
              Reach Uhuru Peak safely with our Deaf-friendly Arusha mountain crew. Every route is
              built around proven altitude acclimatization, twice-daily health checks, and clear
              visual briefings from trailhead to summit night.
            </p>

            <dl class="kili-stats">
              <div class="kili-stats__item">
                <dt>Uhuru Peak</dt>
                <dd>5,895 m</dd>
              </div>
              <div class="kili-stats__item">
                <dt>Route Options</dt>
                <dd>5–8 Days</dd>
              </div>
              <div class="kili-stats__item">
                <dt>Health Checks</dt>
                <dd>2× Daily</dd>
              </div>
              <div class="kili-stats__item">
                <dt>Oxygen &amp; WFR</dt>
                <dd>Every Climb</dd>
              </div>
            </dl>
          </div>

          <figure class="kili-hero__media">
            <img
              src="${kilimanjaroPhoto}"
              alt="High-altitude expedition camp beneath the snow-covered summit of Mount Kilimanjaro."
              width="720"
              height="520"
              loading="lazy"
              decoding="async"
            />
            <figcaption class="kili-hero__badge">
              <strong>Uhuru Peak</strong>
              <span>5,895 m · 19,341 ft</span>
            </figcaption>
          </figure>
        </div>

        <div class="kili-routes">
          <div class="kili-routes__head">
            <h3>Compare Kilimanjaro Routes</h3>
            <p>
              Longer 6–8 day itineraries allow safer altitude acclimatization and higher summit
              success.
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
                <a class="kili-route-card__link" href="${route.href}">Route Details</a>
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
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" focusable="false">${icon}</svg>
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

        <div class="kili-actions">
          <a class="kili-cta" href="#booking-request">Plan My Kilimanjaro Climb</a>
          <a class="kili-cta kili-cta--outline" href="#place-kilimanjaro">
            Explore Kilimanjaro Guide
          </a>
        </div>
      </div>
    </section>
  `;
}
