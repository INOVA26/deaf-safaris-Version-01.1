const leadIconSvg = `<svg class="pillars-band__lead-svg" viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
  <circle cx="21" cy="7.5" r="3" />
  <path d="M14 35 19.5 22.5 24 27l2 8" />
  <path d="M18.5 14.5 24 18.5l5-1.5" />
  <path d="M15.5 20.5 19.5 14l-4.5-1.5-3 6.5" />
  <path d="M29 14v21" />
  <path d="M5 35h30" />
</svg>`;

const pillars = [
  {
    title: 'Sign Language<br />Guides',
    href: '#guides',
    icon: `<path d="M18 11V6a2 2 0 0 0-4 0v4"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>`,
  },
  {
    title: 'Visual-First<br />Briefings',
    href: '#mission-vision',
    icon: `<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.75"/>`,
  },
  {
    title: 'Deaf-Friendly<br />Hospitality',
    href: '#traveller-destinations',
    icon: `<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/>`,
  },
  {
    title: 'Tailor-Made<br />Itineraries',
    href: '#booking-request',
    icon: `<path d="M4 7h10"/><circle cx="17" cy="7" r="2.25"/><path d="M19.25 7H20"/><path d="M4 17h4"/><circle cx="10.25" cy="17" r="2.25"/><path d="M12.5 17H20"/><path d="M4 12h11"/><circle cx="17.25" cy="12" r="2.25"/><path d="M19.5 12H20"/>`,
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
          <span class="pillars-band__lead-icon" aria-hidden="true">${leadIconSvg}</span>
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
                <svg class="pillars-band__icon" viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false">${icon}</svg>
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
