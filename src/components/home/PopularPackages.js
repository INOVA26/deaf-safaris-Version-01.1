import serengetiPhoto from '../../assets/images/destinations/serengeti-1.jpg';
import ngorongoroPhoto from '../../assets/images/destinations/ngorongoro-1.jpg';
import tarangirePhoto from '../../assets/images/destinations/tarangire-1.jpg';
import chemkaPhoto from '../../assets/images/destinations/chemka-1.jpg';
import safariSigningPhoto from '../../assets/images/hero/hero-real-safari-signing.jpg';

const packages = [
  {
    featured: true,
    badge: 'Signature · 7 Days',
    route: 'Tarangire · Serengeti · Ngorongoro · Zanzibar',
    title: '7-Day Tanzania Wildlife Safari & Zanzibar Beach',
    summary:
      'Our flagship Northern Circuit & Spice Island itinerary from Arusha — blending baobab elephants, Serengeti big cats, Ngorongoro Crater, and turquoise Indian Ocean shores.',
    days: [
      ['Day 1:', 'Arusha → Tarangire National Park (baobabs & elephant herds)'],
      ['Days 2–3:', 'Central Serengeti (Seronera big cats & optional sunrise balloon)'],
      ['Day 4:', 'Serengeti → Ngorongoro Highlands / Crater Rim'],
      ['Day 5:', 'Ngorongoro Crater game drive → Arusha flight to Zanzibar'],
      ['Days 6–7:', 'Zanzibar Beach, Spice Farm / Stone Town & ZNZ departure'],
    ],
    price: 'Custom Quote',
    image: safariSigningPhoto,
    alt: 'Deaf Safaris guide and travellers signing together overlooking the Tanzanian savannah.',
    href: '#booking-request',
  },
  {
    badge: '5 Days · Private 4×4',
    route: 'Arusha · Tarangire · Serengeti · Ngorongoro',
    title: '5-Day Classic Northern Circuit Safari',
    summary:
      'Track the Big Five across Tanzania’s three most celebrated parks with unhurried visual wildlife briefings and handpicked tented camps.',
    price: 'From $1,680',
    image: serengetiPhoto,
    alt: 'Acacia trees and open golden plains in Serengeti National Park.',
    href: '#place-serengeti',
  },
  {
    badge: '3 Days · Short Escape',
    route: 'Arusha · Tarangire · Ngorongoro Crater',
    title: '3-Day Tarangire & Ngorongoro Crater',
    summary:
      'Ideal before or after a Kilimanjaro climb — giant baobabs, elephant herds, and a full descent onto the wildlife-rich Ngorongoro Crater floor.',
    price: 'From $890',
    image: ngorongoroPhoto,
    alt: 'Panoramic wildlife view inside Tanzania’s Ngorongoro Crater.',
    href: '#place-ngorongoro',
  },
  {
    badge: '10–12 Days · Grand Odyssey',
    route: 'Kilimanjaro · Serengeti · Ngorongoro · Zanzibar',
    title: '10-Day Kilimanjaro + Serengeti Expedition',
    summary:
      'Combine your Uhuru Peak ascent with a private post-climb recovery safari across Tarangire, Serengeti, and Ngorongoro Crater.',
    price: 'Tailor-Made',
    image: tarangirePhoto,
    alt: 'African elephants walking beneath baobab trees in Tarangire National Park.',
    href: '#booking-request',
  },
  {
    badge: '1 Day · Arusha Excursion',
    route: 'Arusha · Arusha NP · Chemka Springs',
    title: 'Day Trips, Cycling & Chemka Hot Springs',
    summary:
      'Forest giraffes, canoeing, walking safaris, or a crystal-clear swim at Chemka Geothermal Springs — perfect for arrival or rest days.',
    price: 'From $240',
    image: chemkaPhoto,
    alt: 'Turquoise thermal waters surrounded by fig trees at Chemka Hot Springs.',
    href: '#place-chemka',
  },
];

export function PopularPackages() {
  return `
    <section
      id="popular-packages"
      class="lux-section"
      aria-labelledby="popular-packages-heading"
    >
      <div class="lux-container">
        <header class="lux-head lux-head--split">
          <div>
            <p class="lux-script">Tailor-Made Itineraries</p>
            <h2 id="popular-packages-heading" class="lux-title">
              Signature Tanzania Safari &amp; Zanzibar Journeys
            </h2>
            <p class="lux-lead">
              Every sample itinerary is 100% customizable around your dates, sign language, and
              travel style — from 1-day Arusha escapes to 12-day Kilimanjaro &amp; Serengeti
              expeditions.
            </p>
          </div>
          <a class="lux-btn lux-btn--outline" href="#traveller-destinations">View All Destinations</a>
        </header>

        <div class="lux-pkg-grid">
          ${packages
            .map(
              (pkg) => `
            <article class="lux-pkg-card${pkg.featured ? ' lux-pkg-card--featured' : ''}">
              <div class="lux-pkg-card__media">
                <img
                  src="${pkg.image}"
                  alt="${pkg.alt}"
                  width="720"
                  height="480"
                  loading="lazy"
                  decoding="async"
                />
                <span class="lux-route-card__badge">${pkg.badge}</span>
              </div>
              <div class="lux-pkg-card__body">
                <p class="lux-pkg-card__route">${pkg.route}</p>
                <h3>${pkg.title}</h3>
                <p>${pkg.summary}</p>
                ${
                  pkg.days
                    ? `<ul class="lux-pkg-card__days">${pkg.days
                        .map(([d, desc]) => `<li><strong>${d}</strong> ${desc}</li>`)
                        .join('')}</ul>`
                    : ''
                }
                <div class="lux-pkg-card__foot">
                  <div class="lux-pkg-card__price">
                    <span>Guide Rate</span>
                    <strong>${pkg.price}</strong>
                  </div>
                  <a class="lux-text-link" href="${pkg.href}">Plan This Trip</a>
                </div>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function initPopularPackages() {
  return () => {};
}
