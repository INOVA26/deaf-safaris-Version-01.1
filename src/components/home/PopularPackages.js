import serengetiPhoto from '../../assets/images/destinations/serengeti-1.jpg';
import kilimanjaroPhoto from '../../assets/images/destinations/kilimanjaro-1.jpg';
import ngorongoroPhoto from '../../assets/images/destinations/ngorongoro-1.jpg';

const packages = [
  {
    badge: 'Private Safari',
    image: serengetiPhoto,
    alt: 'Golden plains and distant mountains in Serengeti National Park at dusk.',
    route: 'Arusha · Tarangire · Serengeti · Zanzibar',
    title: '7-Day Tanzania Safari & Zanzibar Beach',
    highlight: 'Big Five, Crater Floor & Spice Island',
    price: '$2,150',
    href: '#booking-request',
  },
  {
    badge: 'Summit Climb',
    image: kilimanjaroPhoto,
    alt: 'Snow-capped Mount Kilimanjaro rising above highland plains.',
    route: 'Moshi · Lemosho / Marangu · Uhuru Peak',
    title: '6-Day Kilimanjaro Sign-Guided Climb',
    highlight: 'WFR Signing Guides & Oxygen Standard',
    price: '$1,850',
    href: '#place-kilimanjaro',
  },
  {
    badge: 'Mid-Range',
    image: ngorongoroPhoto,
    alt: 'Wild elephants and safari vehicles crossing the savannah in Tanzania.',
    route: 'Arusha · Tarangire · Ngorongoro',
    title: '3-Day Tarangire & Ngorongoro Crater Escape',
    highlight: 'Elephants, Baobabs & Crater Views',
    price: '$890',
    href: '#place-ngorongoro',
  },
];

export function PopularPackages() {
  return `
    <section
      id="popular-packages"
      class="lux-section fig-packages"
      aria-labelledby="popular-packages-heading"
    >
      <div class="lux-container">
        <header class="lux-head">
          <p class="lux-script">Popular Tanzania Safari Packages</p>
          <h2 id="popular-packages-heading" class="lux-title">
            Discover Tanzania’s Untamed Beauty With Our Expertly Crafted Safari Experiences.
          </h2>
        </header>

        <div class="fig-pkg-grid">
          ${packages
            .map(
              (pkg) => `
            <article class="fig-pkg-card">
              <div class="fig-pkg-card__media">
                <img
                  src="${pkg.image}"
                  alt="${pkg.alt}"
                  width="640"
                  height="400"
                  loading="lazy"
                  decoding="async"
                />
                <span class="fig-pkg-card__badge">${pkg.badge}</span>
              </div>
              <div class="fig-pkg-card__body">
                <p class="fig-pkg-card__route">${pkg.route}</p>
                <h3>${pkg.title}</h3>
                <p class="fig-pkg-card__highlight">${pkg.highlight}</p>
                <div class="fig-pkg-card__foot">
                  <span class="fig-pkg-card__price">Starting from <strong>${pkg.price}</strong></span>
                  <a class="lux-text-link" href="${pkg.href}">View Details</a>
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
