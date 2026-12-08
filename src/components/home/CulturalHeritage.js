import culturePhoto1 from '../../assets/images/destinations/culture-1.jpg';
import culturePhoto2 from '../../assets/images/destinations/culture-2.jpg';
import culturePhoto3 from '../../assets/images/destinations/culture-3.jpg';
import marketPhoto from '../../assets/images/arusha-market.jpg';

const stops = [
  {
    num: '01',
    tag: 'Deaf Artisans',
    title: 'Shanga — Made by Deaf Hands',
    copy: 'Visit the Arusha workshop where Deaf and disabled artisans turn recycled glass, beads and fabric into jewellery and homeware. Watch, sign and create together.',
    image: culturePhoto1,
    alt: 'Handmade beadwork and crafts created by local Tanzanian artisans.',
    feature: true,
  },
  {
    num: '02',
    tag: 'Maasai Culture',
    title: 'Dress in Maasai Shuka',
    copy: 'Step into a Maasai boma, wear the red shuka and beaded collars, and take home unforgettable culture photos.',
    image: culturePhoto2,
    alt: 'Maasai cultural heritage and traditional dress in the Arusha region.',
  },
  {
    num: '03',
    tag: 'Arusha Artists',
    title: 'Studios & Galleries',
    copy: 'Meet painters and Tingatinga artists, and see Tanzanian art created live in Arusha studios.',
    image: culturePhoto3,
    alt: 'Colourful Tanzanian paintings and art at an Arusha gallery.',
  },
  {
    num: '04',
    tag: 'Vinyago & Tools',
    title: 'Vinyago Carvings & Traditional Tools',
    copy: 'Explore hand-carved vinyago sculptures, spears, gourds and everyday tools that tell Tanzania’s story.',
    image: marketPhoto,
    alt: 'Hand-carved vinyago sculptures and traditional tools at an Arusha market.',
  },
];

export function CulturalHeritage() {
  return `
    <section
      id="cultural-heritage"
      class="culture-band"
      aria-labelledby="cultural-heritage-heading"
    >
      <div class="culture-band__shuka" aria-hidden="true"></div>

      <div class="culture-band__inner">
        <header class="culture-band__head">
          <div>
            <p class="culture-band__kicker">Living Heritage · Tanzania</p>
            <h2 id="cultural-heritage-heading">
              Safari Meets Culture — <em>Walk With the People of Arusha</em>
            </h2>
          </div>
          <p class="culture-band__lead">
            Add a day of culture to your safari. Meet Deaf artisans at Shanga, dress like a Maasai,
            visit Arusha artists and discover vinyago carvings — every moment shared directly in
            your sign language.
          </p>
        </header>

        <div class="culture-band__mosaic">
          ${stops
            .map(
              (stop) => `
            <article class="culture-tile${stop.feature ? ' culture-tile--feature' : ''}">
              <img src="${stop.image}" alt="${stop.alt}" width="720" height="720" loading="lazy" decoding="async" />
              <span class="culture-tile__scrim" aria-hidden="true"></span>
              <div class="culture-tile__body">
                <div class="culture-tile__meta">
                  <span class="culture-tile__num">${stop.num}</span>
                  <span class="culture-tile__tag">${stop.tag}</span>
                </div>
                <h3>${stop.title}</h3>
                <p>${stop.copy}</p>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>

        <div class="culture-band__actions">
          <a class="culture-band__cta" href="#place-culture">Explore Cultural Tours</a>
          <a class="culture-band__cta culture-band__cta--outline" href="#booking-request">
            Add Culture to My Safari
          </a>
        </div>
      </div>
    </section>
  `;
}
