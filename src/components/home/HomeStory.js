import pawWatermark from '../../assets/images/brand-icons/paw-watermark.png';
import shapeOne from '../../assets/images/brand-icons/shape-1.png';
import shapeTwo from '../../assets/images/brand-icons/shape-2.png';
import shapeThree from '../../assets/images/brand-icons/shape-3.png';
import shapeFour from '../../assets/images/brand-icons/shape-4.png';
import signHandsWhite from '../../assets/images/brand-icons/sign-hands-white.png';
import signIlyWhite from '../../assets/images/brand-icons/sign-ily-white.png';

const pillars = [
  {
    title: 'Sign Language',
    copy: 'Deaf and signing guides fluent in ASL, BSL, TSL, and International Sign.',
    cta: 'Meet Our Team',
    href: '#guides',
    featured: false,
    img: signHandsWhite,
    shape: shapeOne,
  },
  {
    title: 'Visual Communication',
    copy: 'Written briefings, visual alerts, and direct communication at every step.',
    cta: 'Our Approach',
    href: '#mission-vision',
    featured: true,
    icon: `<path d="M13 21c0-4.4 4.5-8 10-8s10 3.6 10 8-4.5 8-10 8c-1.5 0-3-.3-4.3-.8L13 31l1.5-4.2C13.5 25.2 13 23.2 13 21Z"/><path d="M27 33.5c1.3.4 2.7.5 4 .5 1.4 0 2.7-.2 3.9-.7L40 36l-1.3-3.7c1-1.3 1.6-2.8 1.6-4.5 0-3.2-2.4-5.9-5.8-6.8"/>`,
    shape: shapeTwo,
  },
  {
    title: 'Deaf-Friendly Care',
    copy: 'Warm, inclusive hospitality tailored for Deaf travellers, families, and friends.',
    cta: 'Explore Parks',
    href: '#traveller-destinations',
    featured: false,
    img: signIlyWhite,
    shape: shapeThree,
  },
  {
    title: 'Personal Support',
    copy: 'Message us on WhatsApp to plan dates, group size, and sign preferences.',
    cta: 'Book Now',
    href: '#booking-request',
    featured: false,
    icon: `<rect x="13" y="16" width="22" height="20" rx="2.5"/><path d="M19 13v5M29 13v5M13 22h22"/><circle cx="33" cy="34" r="6" fill="none"/><path d="M33 31v3l2 1.5"/>`,
    shape: shapeFour,
  },
];

export function About() {
  return `<section class="reference-welcome" id="our-story" aria-labelledby="about-heading">
    <div class="reference-welcome__paw-bg" aria-hidden="true">
      <img src="${pawWatermark}" alt="" loading="lazy" />
    </div>
    <div class="reference-container reference-welcome__content">
      <header class="reference-heading"><p class="reference-eyebrow">Bespoke Trip Planner</p><p class="reference-subhead">Well-Connected Travel Organizer</p><h2 id="about-heading">Trusted · Local · Tour · Operator</h2><p>As a Deaf-led team in Tanzania, we craft inclusive safaris and Kilimanjaro climbs guided in your preferred sign language — personal, visual, and barrier-free.</p></header>
      <ul class="about-pillars" role="list">
        ${pillars
          .map(
            ({ title, copy, cta, href, featured, img, icon, shape }) => `
          <li class="about-pillars__item${featured ? ' is-featured' : ''}">
            <div class="about-pillars__badge" aria-hidden="true">
              <img class="about-pillars__blob" src="${shape}" alt="" loading="lazy" />
              ${
                img
                  ? `<img class="about-pillars__symbol" src="${img}" alt="" loading="lazy" />`
                  : `<svg class="about-pillars__icon" viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false">${icon}</svg>`
              }
            </div>
            <h3>${title}</h3>
            <p>${copy}</p>
            <a class="about-pillars__link" href="${href}">${cta}</a>
          </li>`,
          )
          .join('')}
      </ul>
      <div class="about-pillars__cta-row">
        <a class="button about-pillars__more" href="#about">Know More</a>
      </div>
    </div>
  </section>`;
}
