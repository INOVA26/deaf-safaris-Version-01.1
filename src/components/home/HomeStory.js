const pillars = [
  {
    index: '01',
    title: 'Sign Language',
    copy: 'Deaf and signing guides fluent in ASL, BSL, TSL, and International Sign — zero communication barriers.',
    cta: 'Meet Our Team',
    href: '#guides',
    icon: `<path d="M18 11V6a2 2 0 0 0-4 0v4"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>`,
  },
  {
    index: '02',
    title: 'Visual Communication',
    copy: 'Clear written briefings, visual trail alerts, and direct face-to-face connection at every moment.',
    cta: 'Our Approach',
    href: '#mission-vision',
    icon: `<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>`,
  },
  {
    index: '03',
    title: 'Deaf-Friendly Care',
    copy: 'Warm, thoughtful Tanzanian hospitality tailored around Deaf travellers, families, and small groups.',
    cta: 'Explore Parks',
    href: '#traveller-destinations',
    icon: `<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/>`,
  },
  {
    index: '04',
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
          <p class="reference-kicker">We are your</p>
          <p class="reference-eyebrow">Bespoke Trip Planner</p>
          <p class="reference-subhead">Well-Connected Travel Organizer</p>
          <h2 id="about-heading">Trusted Local Tour Operator</h2>
        </div>
        <p>As a Deaf-led team in Tanzania, we craft inclusive safaris and Kilimanjaro climbs guided in your preferred sign language — personal, visual, and completely barrier-free.</p>
      </header>
      <ul class="about-pillars" role="list">
        ${pillars
          .map(
            ({ index, title, copy, cta, href, icon }) => `
          <li class="about-pillars__item">
            <span class="about-pillars__index" aria-hidden="true">${index}</span>
            <div class="about-pillars__badge" aria-hidden="true">
              <svg class="about-pillars__icon" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" focusable="false">${icon}</svg>
            </div>
            <h3>${title}</h3>
            <p>${copy}</p>
            <a class="about-pillars__link" href="${href}">
              <span>${cta}</span>
              <span class="about-pillars__arrow" aria-hidden="true">&rarr;</span>
            </a>
          </li>`,
          )
          .join('')}
      </ul>
      <div class="about-pillars__cta-row">
        <a class="button about-pillars__more" href="#about">Discover Our Story <span aria-hidden="true">&rarr;</span></a>
      </div>
    </div>
  </section>`;
}
