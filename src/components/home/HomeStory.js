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
        <p class="lux-story-minimal__script">Our Story</p>
        <p class="lux-story-minimal__sub">Deaf-Led Safaris &amp; Kilimanjaro Climbs</p>
        <h2 id="about-heading" class="lux-story-minimal__title">
          Trusted Local Tour Operator in Tanzania
        </h2>
        <p class="lux-story-minimal__copy">
          Founded in Arusha by CEO Ernest Josephat and our Deaf-led Tanzanian team, Deaf Safaris
          brings you face-to-face with Africa’s wildlife, mountains, and cultures — with zero
          communication barriers. Every briefing, game drive, and summit moment is guided directly
          in ASL, BSL, TSL, or International Sign.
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
