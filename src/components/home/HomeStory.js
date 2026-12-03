const pillars = [
  {
    title: 'Sign Language',
    copy: 'Deaf and signing guides fluent in ASL, BSL, TSL, and International Sign — zero communication barriers.',
    cta: 'Meet Our Team',
    href: '#guides',
    icon: `<path d="M18 11V6a2 2 0 0 0-4 0v4"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>`,
  },
  {
    title: 'Visual Communication',
    copy: 'Clear written briefings, visual trail alerts, and direct face-to-face connection at every moment.',
    cta: 'Our Approach',
    href: '#mission-vision',
    icon: `<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>`,
  },
  {
    title: 'Deaf-Friendly Care',
    copy: 'Warm, thoughtful Tanzanian hospitality tailored around Deaf travellers, families, and small groups.',
    cta: 'Explore Parks',
    href: '#traveller-destinations',
    icon: `<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/>`,
  },
  {
    title: 'Personal Support',
    copy: 'Direct text and sign-language video support on WhatsApp to shape your dates, pace, and route.',
    cta: 'Book Now',
    href: '#booking-request',
    icon: `<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>`,
  },
];

export function About() {
  return `<section class="reference-welcome" id="our-story" aria-labelledby="about-heading">
    <div class="reference-container reference-welcome__content">
      <header class="reference-heading">
        <div class="reference-heading__lockup">
          <p class="reference-eyebrow">Bespoke Trip Planner</p>
          <p class="reference-subhead">Well-Connected Travel Organizer</p>
          <h2 id="about-heading">Trusted Local Tour Operator</h2>
        </div>
        <div class="reference-heading__story">
          <p>Founded in Arusha, Tanzania, <strong>Deaf Safaris</strong> was born from a clear conviction: the Deaf and Hard-of-Hearing community deserves to experience Africa’s wildlife, mountains, and cultures without communication barriers. Too many tours rely on spoken commentary that leaves Deaf travellers missing the story unfolding right before their eyes.</p>
          <p>As a Deaf-led local team fluent in <strong>ASL, BSL, TSL, and International Sign</strong>, we craft private, tailor-made safaris and Kilimanjaro climbs where every briefing, wildlife tracking moment, and cultural encounter is shared directly in your sign language — personal, deeply visual, and unforgettable.</p>
        </div>
      </header>
    </div>
  </section>`;
}

export function WhyDeafSafaris() {
  return `<section class="pillars-band" id="why-deaf-safaris" aria-labelledby="why-deaf-safaris-heading">
    <div class="pillars-band__inner">
      <header class="pillars-band__head">
        <h2 id="why-deaf-safaris-heading">Crafted for Visual, Barrier-Free Travel</h2>
        <p>Every journey is built around Deaf culture, clear visual communication, and genuine Tanzanian hospitality.</p>
      </header>
      <ul class="pillars-band__grid" role="list">
        ${pillars
          .map(
            ({ title, copy, cta, href, icon }) => `
          <li class="pillars-band__item">
            <div class="pillars-band__icon-box" aria-hidden="true">
              <svg class="pillars-band__icon" viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" focusable="false">${icon}</svg>
            </div>
            <h3>${title}</h3>
            <p>${copy}</p>
            <a class="pillars-band__link" href="${href}">${cta} <span class="pillars-band__arrow" aria-hidden="true">&rarr;</span></a>
          </li>`,
          )
          .join('')}
      </ul>
      <div class="pillars-band__cta-row">
        <a class="pillars-band__cta" href="#about">Discover Our Story</a>
      </div>
    </div>
  </section>`;
}
