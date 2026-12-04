import culturePhoto1 from '../../assets/images/destinations/culture-1.jpg';
import culturePhoto2 from '../../assets/images/destinations/culture-2.jpg';
import culturePhoto3 from '../../assets/images/destinations/culture-3.jpg';

const experiences = [
  {
    num: '01',
    title: 'Maasai Boma Encounters',
    copy: 'Handmade beadwork, traditional dances, and warm village stories shared face-to-face.',
    image: culturePhoto1,
    alt: 'Tanzanian Maasai cultural heritage and artistry.',
    href: '#place-culture',
  },
  {
    num: '02',
    title: 'Arusha Art & Tingatinga',
    copy: 'Explore Makonde woodcarvings, vibrant East African paintings, and local craft studios.',
    image: culturePhoto2,
    alt: 'Handcrafted East African sculptures and Tingatinga art.',
    href: '#place-culture',
  },
  {
    num: '03',
    title: 'Chagga Coffee & Local Life',
    copy: 'Roast fresh highland coffee on Kilimanjaro’s foothills and connect with local makers.',
    image: culturePhoto3,
    alt: 'Traditional Tanzanian crafts and village life.',
    href: '#place-culture',
  },
];

export function CulturalHeritage() {
  return `
    <section
      id="cultural-heritage"
      class="culture-band"
      aria-labelledby="cultural-heritage-heading"
    >
      <div class="culture-band__trim" aria-hidden="true"></div>
      <div class="culture-band__medallion" aria-hidden="true"></div>

      <div class="culture-band__inner">
        <div class="culture-band__story">
          <p class="culture-band__kicker">Living Heritage · Tanzania</p>
          <h2 id="cultural-heritage-heading">
            Meet the Heart of Tanzania — <em>Beyond the Safari Trail</em>
          </h2>
          <p class="culture-band__lead">
            From Maasai bomas and Arusha art studios to Chagga coffee farms on Kilimanjaro’s
            foothills, every cultural visit is guided directly in your sign language — unhurried,
            respectful, and deeply personal.
          </p>

          <div class="culture-band__actions">
            <a class="culture-band__cta" href="#place-culture">Explore Cultural Tours</a>
            <a class="culture-band__cta culture-band__cta--outline" href="#booking-request">
              Plan a Village Visit
            </a>
          </div>
        </div>

        <ul class="culture-band__list" role="list">
          ${experiences
            .map(
              (item) => `
            <li class="culture-band__row">
              <a class="culture-band__row-link" href="${item.href}">
                <img
                  class="culture-band__thumb"
                  src="${item.image}"
                  alt="${item.alt}"
                  width="72"
                  height="72"
                  loading="lazy"
                  decoding="async"
                />
                <div class="culture-band__row-copy">
                  <span class="culture-band__num">${item.num}</span>
                  <h3>${item.title}</h3>
                  <p>${item.copy}</p>
                </div>
                <span class="culture-band__row-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false">
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </span>
              </a>
            </li>
          `,
            )
            .join('')}
        </ul>
      </div>
    </section>
  `;
}
