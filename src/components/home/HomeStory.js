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
    <section class="lux-section lux-story-minimal" id="our-story" aria-labelledby="about-heading">
      <div class="lux-container lux-story-minimal__inner">
        <p class="lux-story-minimal__script">About Us</p>
        <p class="lux-story-minimal__sub">Who We Are</p>
        <h2 id="about-heading" class="lux-story-minimal__title">
          Your Gateway to Unforgettable Tanzania Journeys
        </h2>
        <p class="lux-story-minimal__copy">
          Founded in Arusha by CEO Ernest Josephat with a passion for exploration and a commitment
          to exceptional service, Deaf Safaris is a trusted name in accessible Tanzania travel. We
          believe a Kilimanjaro climb or wildlife safari is never just about reaching a destination
          — it is about the journey itself, shared seamlessly in ASL, BSL, TSL, or International
          Sign.
        </p>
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
