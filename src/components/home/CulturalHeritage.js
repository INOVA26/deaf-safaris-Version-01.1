import culturePhoto1 from '../../assets/images/destinations/culture-1.jpg';
import culturePhoto2 from '../../assets/images/destinations/culture-2.jpg';
import culturePhoto3 from '../../assets/images/destinations/culture-3.jpg';
import marketPhoto from '../../assets/images/arusha-market.jpg';

const stops = [
  {
    tag: '01 · Deaf Artisans',
    title: 'Shanga — Made by Deaf Hands',
    copy: 'Visit the Arusha workshop where Deaf artisans craft jewellery and glassware from recycled materials. Watch, sign, and create together.',
    image: culturePhoto1,
    alt: 'Handmade beadwork and crafts created by local Tanzanian artisans.',
  },
  {
    tag: '02 · Maasai Culture',
    title: 'Dress in Maasai Shuka',
    copy: 'Step into a welcoming Maasai boma near Arusha, wear traditional red shuka and beadwork, and capture unforgettable cultural portraits.',
    image: culturePhoto2,
    alt: 'Maasai cultural heritage and traditional dress in the Arusha region.',
  },
  {
    tag: '03 · Arusha Artists',
    title: 'Studios & Galleries',
    copy: 'Meet Tanzanian painters and Tingatinga artists in Arusha studios and experience East African visual art created live.',
    image: culturePhoto3,
    alt: 'Colourful Tanzanian paintings and art at an Arusha gallery.',
  },
  {
    tag: '04 · Vinyago & Tools',
    title: 'Vinyago Carvings & Tools',
    copy: 'Discover hand-carved wooden vinyago sculptures, spears, gourds, and everyday heritage tools that tell Tanzania’s story.',
    image: marketPhoto,
    alt: 'Hand-carved vinyago sculptures and traditional tools at an Arusha market.',
  },
];

export function CulturalHeritage() {
  return `
    <section
      id="cultural-heritage"
      class="lux-section"
      aria-labelledby="cultural-heritage-heading"
    >
      <div class="lux-container">
        <header class="lux-head lux-head--split">
          <div>
            <p class="lux-script">Living Heritage · Arusha</p>
            <h2 id="cultural-heritage-heading" class="lux-title">
              Safari Meets Culture — Walk With the People of Tanzania
            </h2>
            <p class="lux-lead">
              Pair your Kilimanjaro climb or wildlife safari with authentic cultural encounters —
              every visit shared directly in your sign language.
            </p>
          </div>
          <a class="lux-btn lux-btn--outline" href="#place-culture">Explore Cultural Tours</a>
        </header>

        <div class="lux-culture__grid">
          ${stops
            .map(
              (stop) => `
            <article class="lux-culture-card">
              <div class="lux-culture-card__media">
                <img
                  src="${stop.image}"
                  alt="${stop.alt}"
                  width="540"
                  height="430"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div class="lux-culture-card__body">
                <span class="lux-culture-card__tag">${stop.tag}</span>
                <h3>${stop.title}</h3>
                <p>${stop.copy}</p>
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
