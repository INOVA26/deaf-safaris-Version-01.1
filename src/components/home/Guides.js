import portrait from '../../assets/images/about-mountain-portrait.jpg';
import mikePortrait from '../../assets/images/mike-profile.png';
import kiliBackdrop from '../../assets/images/hero/hero-real-kili-team.jpg';
import safariBackdrop from '../../assets/images/hero/hero-real-safari-signing.jpg';
import serengetiBackdrop from '../../assets/images/destinations/serengeti-2.jpg';
import logo from '../../assets/images/deaf-safaris-logo-512.png';
import { PawTrail } from '../shared/PawTrail.js';

const COMPASS_SVG = `
<svg class="amani-profile__compass" viewBox="0 0 140 140" fill="none" aria-hidden="true">
  <circle cx="70" cy="70" r="46" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2" />
  <circle cx="70" cy="70" r="39" stroke="currentColor" stroke-width="1.1" />
  <circle cx="70" cy="70" r="31" stroke="currentColor" stroke-width="0.9" stroke-dasharray="2 3" />
  <circle cx="70" cy="70" r="22" stroke="currentColor" stroke-width="0.9" />
  <path d="M70 16 L76 62 L124 70 L76 78 L70 124 L64 78 L16 70 L64 62 Z" stroke="currentColor" stroke-width="1.2" fill="none" />
  <path d="M70 16 L76 62 L70 70 Z" fill="currentColor" />
  <path d="M124 70 L76 78 L70 70 Z" fill="currentColor" />
  <path d="M70 124 L64 78 L70 70 Z" fill="currentColor" />
  <path d="M16 70 L64 62 L70 70 Z" fill="currentColor" />
  <path d="M46 46 L65 65 M94 46 L75 65 M94 94 L75 75 M46 94 L65 75" stroke="currentColor" stroke-width="1.4" />
  <circle cx="70" cy="70" r="6" fill="#fbfaf8" stroke="currentColor" stroke-width="1.4" />
  <text x="70" y="12" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="600" fill="currentColor">N</text>
  <text x="70" y="137" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="600" fill="currentColor">S</text>
  <text x="133" y="74" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="600" fill="currentColor">E</text>
  <text x="8" y="74" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="600" fill="currentColor">W</text>
  <text x="103" y="39" text-anchor="middle" font-family="Georgia, serif" font-size="8" fill="currentColor">ne</text>
  <text x="103" y="106" text-anchor="middle" font-family="Georgia, serif" font-size="8" fill="currentColor">se</text>
  <text x="37" y="106" text-anchor="middle" font-family="Georgia, serif" font-size="8" fill="currentColor">sw</text>
  <text x="37" y="39" text-anchor="middle" font-family="Georgia, serif" font-size="8" fill="currentColor">nw</text>
</svg>
`;

const teamMembers = [
  {
    bannerRole: 'Founder, Director',
    name: 'Ernest Josephat',
    role: 'Founder & CEO, Deaf Safaris',
    badges: ['terrain', 'sign_language', 'directions_car', 'explore'],
    quote: 'Every summit is brighter when the journey is shared without barriers.',
    bio: [
      'Founded in Kaloleni, Arusha, Deaf Safaris grew from Ernest Josephat’s vision to open Tanzania’s wildlife, mountains, and cultures to the Deaf and Hard-of-Hearing community with zero communication barriers.',
      'From leading high-altitude Mount Kilimanjaro expeditions to personally checking every lodge, 4×4 Land Cruiser, and visual briefing, Ernest brings warmth, local mastery, and heartfelt Deaf-led hospitality to every guest.',
    ],
    image: portrait,
    backdrop: kiliBackdrop,
    alt: "Ernest Josephat smiling on the snow near Kilimanjaro's glaciers.",
  },
  {
    bannerRole: 'Senior Safari Guide',
    name: 'Mike',
    role: 'Senior Safari Guide',
    badges: ['pets', 'directions_car', 'sign_language', 'photo_camera'],
    quote: 'Not all those who wander are lost — some are tracking the wild in sign.',
    bio: [
      'Part of our dedicated Arusha guiding team, Mike knows the Northern Circuit like the back of his hand — from Tarangire’s ancient baobabs and elephant herds to the big cats of Central Serengeti and Ngorongoro Crater.',
      'Fluent in visual wildlife storytelling, Mike ensures every game drive moves at an unhurried pace so Deaf travellers, families, and photographers never miss a single detail unfolding across the plains.',
    ],
    image: mikePortrait,
    backdrop: safariBackdrop,
    alt: 'Mike wearing a Deaf Safaris Tanzania shirt.',
    profileCrop: true,
  },
  {
    bannerRole: 'Digital & Creative',
    name: 'Hyune',
    role: 'Digital & Media',
    badges: ['photo_camera', 'videocam', 'sign_language', 'public'],
    quote: 'Great stories travel beyond words — through images, hands, and heart.',
    bio: [
      'Hyune supports the Deaf Safaris digital presence, visual storytelling, and creative media — helping travellers around the world discover what barrier-free Tanzania safaris and Kilimanjaro climbs feel like before they even pack their bags.',
      'Working closely with our Arusha team, Hyune turns real trail moments into clear, accessible guides and inspiring travel stories.',
    ],
    initials: 'H',
    backdrop: serengetiBackdrop,
  },
];

export function Guides(id = 'guides') {
  return `
    <section class="guides about-page__guides-wrap" id="${id}" aria-labelledby="${id}-heading">
      <div class="lux-container">
        <header class="lux-head">
          ${PawTrail()}
          <p class="lux-script">The People Behind Your Journey</p>
          <h2 id="${id}-heading" class="lux-title">Meet Our Team</h2>
          <p class="lux-lead">
            Get to know the Arusha-based Deaf and signing specialists who plan, guide, and care for
            every step of your Tanzania adventure.
          </p>
        </header>

        <div class="amani-team" ${id === 'guides' ? 'data-team-stack' : ''}>
          ${teamMembers
            .map(
              (m, idx) => `
            <article class="about-page__guide-card" data-amani-profile="${idx % 2 === 1 ? 'alt' : 'default'}">
              <div class="amani-profile__visual">
                <div class="amani-profile__stamp">${m.bannerRole}</div>
                ${COMPASS_SVG}
                <div class="amani-profile__card">
                  <div class="amani-profile__card-head">
                    <h3>${m.name}</h3>
                    <p>${m.role}</p>
                    <div class="amani-profile__badges" aria-hidden="true">
                      ${m.badges
                        .map(
                          (icon, bIdx) =>
                            `<span class="amani-profile__badge amani-profile__badge--${bIdx}"><span class="material-symbols-rounded">${icon}</span></span>`,
                        )
                        .join('')}
                    </div>
                  </div>
                  <div class="amani-profile__card-scene">
                    <img
                      class="amani-profile__backdrop"
                      src="${m.backdrop}"
                      alt=""
                      aria-hidden="true"
                      width="560"
                      height="240"
                      loading="lazy"
                      decoding="async"
                    />
                    <div class="amani-profile__avatar${m.image ? '' : ' amani-profile__avatar--placeholder'}">
                      ${
                        m.image
                          ? `<img src="${m.image}" alt="${m.alt}" class="${m.profileCrop ? 'amani-profile__avatar-crop' : ''}" width="180" height="180" loading="lazy" decoding="async" />`
                          : `<img class="about-page__guide-logo" src="${logo}" alt="" width="80" height="80" loading="lazy" decoding="async" /><span class="amani-profile__initials" aria-hidden="true">${m.initials}</span>`
                      }
                    </div>
                  </div>
                </div>
                <p class="amani-profile__quote">
                  <span class="amani-profile__qmark" aria-hidden="true">“</span>
                  <span>${m.quote}</span>
                  <span class="amani-profile__qmark" aria-hidden="true">”</span>
                </p>
              </div>

              <div class="amani-profile__bio">
                ${m.bio.map((p) => `<p>${p}</p>`).join('')}
              </div>
            </article>
          `,
            )
            .join('')}
        </div>

        <div class="lux-kili__cta-row">
          <a class="lux-btn" href="#enquiries">Plan a Journey With Us</a>
        </div>
      </div>
    </section>
  `;
}
