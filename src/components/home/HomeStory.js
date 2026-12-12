import uhuruSummitPhoto from '../../assets/images/hero/hero-uhuru-summit.jpg';

const pillars = [
  {
    num: '01',
    title: 'Direct Sign-Language Guiding',
    copy: 'Every briefing, wildlife sighting, and summit push is guided directly in ASL, BSL, TSL, or International Sign — never lost in spoken translation.',
  },
  {
    num: '02',
    title: 'Kilimanjaro Safety First',
    copy: 'Wilderness First Responder-certified guides, twice-daily pulse and blood-oxygen checks, bottled oxygen, and acclimatisation-first pacing on every climb.',
  },
  {
    num: '03',
    title: '100% Local Arusha Team',
    copy: 'Based in Kaloleni, Arusha, we operate every climb and safari directly with our own guides, mountain cooks, and porters — no middlemen.',
  },
  {
    num: '04',
    title: 'Private, Tailor-Made Pace',
    copy: 'Your dates, your route, your comfort. Whether climbing Uhuru Peak or crossing the Serengeti, every day unfolds at your rhythm.',
  },
];

export function About() {
  return `
    <section class="lux-section" id="our-story" aria-labelledby="about-heading">
      <div class="lux-container lux-story__grid">
        <div class="lux-story__copy">
          <p class="lux-script">Our Story</p>
          <h2 id="about-heading" class="lux-title">
            Bespoke Deaf-Led Kilimanjaro Climbs &amp; Tanzania Safaris
          </h2>
          <p class="lux-lead">
            Founded in Kaloleni, Arusha by CEO <strong>Ernest Josephat</strong> and our Deaf-led
            Tanzanian team, <strong>Deaf Safaris</strong> was built on a simple conviction:
            every Deaf and Hard-of-Hearing traveller deserves to stand on Africa’s highest summit
            and explore the Serengeti with zero communication barriers.
          </p>
          <p>
            From your first WhatsApp message to your final summit celebration, we plan and lead
            every expedition ourselves — combining deep Kilimanjaro mountain expertise with
            natural sign-language storytelling across Tanzania.
          </p>

          <div class="lux-story__meta">
            <div>
              <strong>5,895 m</strong>
              <span>Uhuru Peak Specialists</span>
            </div>
            <div>
              <strong>4+ Languages</strong>
              <span>ASL · BSL · TSL · IS</span>
            </div>
            <div>
              <strong>Arusha, TZ</strong>
              <span>100% Local Outfitter</span>
            </div>
          </div>

          <div class="lux-story__actions">
            <a class="lux-btn" href="#place-kilimanjaro">Explore Kilimanjaro Routes</a>
            <a class="lux-text-link" href="#about">Read Our Full Story</a>
          </div>
        </div>

        <figure class="lux-story__media">
          <img
            src="${uhuruSummitPhoto}"
            alt="The Deaf Safaris team celebrating at the Mount Kilimanjaro Uhuru Peak summit sign holding the Deaf Safaris banner."
            width="975"
            height="1280"
            loading="lazy"
            decoding="async"
          />
          <figcaption class="lux-story__caption">
            Deaf Safaris climbers celebrating at Uhuru Peak — 5,895 m, Mount Kilimanjaro.
          </figcaption>
        </figure>
      </div>
    </section>
  `;
}

export function WhyDeafSafaris() {
  return `
    <section class="lux-section lux-section--sand" id="why-deaf-safaris" aria-labelledby="why-deaf-safaris-heading">
      <div class="lux-container">
        <header class="lux-head">
          <p class="lux-script">Why Travel With Us</p>
          <h2 id="why-deaf-safaris-heading" class="lux-title">
            Crafted for Visual, Barrier-Free Travel
          </h2>
          <p class="lux-lead">
            Thoughtful planning, genuine Tanzanian hospitality, and clear visual communication
            from the trailhead to the summit.
          </p>
        </header>

        <ul class="lux-pillars__grid" role="list">
          ${pillars
            .map(
              (item) => `
            <li class="lux-pillar-card">
              <span class="lux-pillar-card__num">${item.num}</span>
              <h3>${item.title}</h3>
              <p>${item.copy}</p>
            </li>
          `,
            )
            .join('')}
        </ul>
      </div>
    </section>
  `;
}
