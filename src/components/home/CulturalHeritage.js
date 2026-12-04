import culturePhoto1 from '../../assets/images/destinations/culture-1.jpg';
import culturePhoto2 from '../../assets/images/destinations/culture-2.jpg';
import culturePhoto3 from '../../assets/images/destinations/culture-3.jpg';

const culturalExperiences = [
  {
    tag: 'Community',
    title: 'Maasai Boma Encounters',
    copy: 'Share stories, beadwork, and traditional dances with Deaf-friendly visual interpretation.',
    image: culturePhoto1,
    alt: 'Vibrant Tanzanian cultural art and heritage display in Arusha.',
    href: '#place-culture',
  },
  {
    tag: 'Art & Craft',
    title: 'Arusha Cultural Heritage',
    copy: 'Explore hand-carved sculptures, Tingatinga paintings, and East African textiles at your pace.',
    image: culturePhoto2,
    alt: 'Handcrafted East African sculptures and cultural gallery pieces.',
    href: '#place-culture',
  },
  {
    tag: 'Local Life',
    title: 'Coffee, Markets & Traditions',
    copy: 'Taste highland coffee on Kilimanjaro’s foothills and connect warmly with local makers.',
    image: culturePhoto3,
    alt: 'Traditional Tanzanian crafts and colorful cultural heritage.',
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
      <div class="culture-band__ribbon culture-band__ribbon--tr" aria-hidden="true"></div>
      <div class="culture-band__ribbon culture-band__ribbon--bl" aria-hidden="true"></div>

      <div class="culture-band__inner">
        <header class="culture-band__head">
          <p class="culture-band__org">DEAF SAFARIS · ARUSHA, TANZANIA</p>
          <p class="culture-band__script">Living Heritage</p>

          <h2 id="cultural-heritage-heading" class="culture-band__poster-title">
            <span>TANZANIAN</span>
            <span>CULTURE</span>
          </h2>

          <p class="culture-band__lead">
            Experience <strong>diverse Tanzanian culture</strong> — Maasai traditions, Arusha art,
            and warm local hospitality shared directly in your sign language.
          </p>

          <div class="culture-band__pills" aria-label="Cultural tour highlights">
            <span class="culture-band__pill culture-band__pill--ochre">Maasai Heritage</span>
            <span class="culture-band__pill culture-band__pill--brown">Sign Language Guided</span>
            <span class="culture-band__pill culture-band__pill--forest">Local Artisans</span>
          </div>
        </header>

        <div class="culture-band__grid">
          ${culturalExperiences
            .map(
              (item) => `
            <article class="culture-card">
              <a class="culture-card__media" href="${item.href}" aria-label="${item.title}">
                <img
                  src="${item.image}"
                  alt="${item.alt}"
                  width="640"
                  height="420"
                  loading="lazy"
                  decoding="async"
                />
                <span class="culture-card__tag">${item.tag}</span>
              </a>
              <div class="culture-card__body">
                <h3><a href="${item.href}">${item.title}</a></h3>
                <p>${item.copy}</p>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>

        <div class="culture-band__cta-row">
          <a class="culture-band__cta" href="#place-culture">Explore Cultural Tours</a>
        </div>
      </div>
    </section>
  `;
}
