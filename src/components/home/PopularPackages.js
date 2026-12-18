import serengetiPhoto from '../../assets/images/destinations/serengeti-1.jpg';
import kilimanjaroPhoto from '../../assets/images/destinations/kilimanjaro-1.jpg';
import ngorongoroPhoto from '../../assets/images/destinations/ngorongoro-1.jpg';

const packages = [
  {
    badge: '5 Days · 4 Nights',
    image: serengetiPhoto,
    alt: 'Golden plains and distant mountains in Serengeti National Park at dusk.',
    route: 'Arusha · Tarangire · Serengeti · Ngorongoro',
    title: '5-Day / 4-Night Tanzania Wildlife Safari',
    highlight: '1 Guest: $2,300 · 4 Guests: $1,650/pp · 6 Guests: $1,550/pp',
    price: '$1,550',
    href: '#booking-request',
  },
  {
    badge: '6–8 Days · Summit',
    image: kilimanjaroPhoto,
    alt: 'Snow-capped Mount Kilimanjaro rising above highland plains.',
    route: 'Marangu $1,850 · Rongai $2,000 · Machame $2,250 · Lemosho $2,380',
    title: 'Kilimanjaro Sign-Guided Summit Climb',
    highlight: 'WFR Signing Guides, Meals & Oxygen Standard',
    price: '$1,850',
    href: '#place-kilimanjaro',
  },
  {
    badge: '3 Days · 2 Nights',
    image: ngorongoroPhoto,
    alt: 'Wild elephants and safari vehicles crossing the savannah in Tanzania.',
    route: 'Arusha · Tarangire · Ngorongoro Crater',
    title: '3-Day / 2-Night Classic Northern Safari',
    highlight: '1 Guest: $1,300 · 4 Guests: $860/pp · 6 Guests: $600/pp',
    price: '$600',
    href: '#booking-request',
  },
];

const includedItems = [
  'Private 4×4 Safari Land Cruiser',
  'Deaf-Led Signing Guide',
  'Full-Board Fresh Meals',
  'Bottled Drinking Water',
  'Camp, Luxury Lodge & Hotel Options',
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
                  <span class="fig-pkg-card__price">From <strong>${pkg.price}</strong> / person</span>
                  <a class="lux-text-link" href="${pkg.href}">Book Now</a>
                </div>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>

        <div class="fig-safari-rates">
          <div class="fig-safari-rates__tiers">
            <div class="fig-tier-box">
              <h3>5 Days / 4 Nights Safari</h3>
              <dl>
                <div><dt>Solo (1 Person)</dt><dd>$2,300</dd></div>
                <div><dt>Group of 4</dt><dd>$1,650 / person</dd></div>
                <div><dt>Group of 6</dt><dd>$1,550 / person</dd></div>
              </dl>
            </div>
            <div class="fig-tier-box">
              <h3>3 Days / 2 Nights Safari</h3>
              <dl>
                <div><dt>Solo (1 Person)</dt><dd>$1,300</dd></div>
                <div><dt>Group of 4</dt><dd>$860 / person</dd></div>
                <div><dt>Group of 6</dt><dd>$600 / person</dd></div>
              </dl>
            </div>
          </div>

          <div class="fig-included">
            <span class="fig-included__label">Included on Every Safari:</span>
            <ul class="fig-included__list" role="list">
              ${includedItems.map((item) => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initPopularPackages() {
  return () => {};
}
