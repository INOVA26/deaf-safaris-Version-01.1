const pillars = [
  {
    title: 'Sign Language<br />Guides',
    href: '#guides',
    icon: 'sign_language',
  },
  {
    title: 'Visual-First<br />Briefings',
    href: '#mission-vision',
    icon: 'visibility',
  },
  {
    title: 'Deaf-Friendly<br />Hospitality',
    href: '#traveller-destinations',
    icon: 'volunteer_activism',
  },
  {
    title: 'Tailor-Made<br />Itineraries',
    href: '#booking-request',
    icon: 'tune',
  },
];

export function About() {
  return `<section class="reference-welcome" id="our-story" aria-labelledby="about-heading">
    <div class="reference-container reference-welcome__content">
      <header class="reference-heading">
        <div class="reference-heading__lockup">
          <p class="reference-eyebrow">Our Story</p>
          <p class="reference-subhead">Deaf-Led Safaris &amp; Kilimanjaro Climbs</p>
          <h2 id="about-heading">Tanzania, Experienced in Your Sign Language</h2>
        </div>
        <div class="reference-heading__story">
          <p>Founded in Arusha by CEO <strong>Ernest Josephat</strong> and our Deaf-led Tanzanian team, <strong>Deaf Safaris</strong> brings you face-to-face with Africa’s wildlife, mountains, and cultures — with zero communication barriers. Every briefing, game drive, and summit moment is guided directly in <strong>ASL, BSL, TSL, or International Sign</strong>.</p>
        </div>
      </header>
    </div>
  </section>`;
}

export function WhyDeafSafaris() {
  return `<section class="pillars-band" id="why-deaf-safaris" aria-labelledby="why-deaf-safaris-heading">
    <div class="pillars-band__backdrop" aria-hidden="true"></div>
    <div class="pillars-band__inner">
      <header class="pillars-band__head">
        <div class="pillars-band__head-left">
          <span class="pillars-band__lead-icon material-symbols-rounded" aria-hidden="true">hiking</span>
          <div class="pillars-band__head-copy">
            <h2 id="why-deaf-safaris-heading">Crafted for Visual, Barrier-Free Travel</h2>
            <p>Every journey is built around Deaf culture, clear visual communication, and genuine Tanzanian hospitality.</p>
          </div>
        </div>
        <a class="pillars-band__cta" href="#traveller-destinations">VIEW ALL SAFARIS</a>
      </header>
      <ul class="pillars-band__grid" role="list">
        ${pillars
          .map(
            ({ title, href, icon }) => `
          <li class="pillars-band__item">
            <a class="pillars-band__card" href="${href}">
              <span class="pillars-band__icon-box" aria-hidden="true">
                <span class="material-symbols-rounded">${icon}</span>
              </span>
              <h3>${title}</h3>
            </a>
          </li>`,
          )
          .join('')}
      </ul>
    </div>
  </section>`;
}
