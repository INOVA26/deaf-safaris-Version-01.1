import kiliTeamPhoto from '../../assets/images/hero/hero-real-kili-team.jpg';

const mountainRates = [
  {
    name: 'Machame Route',
    duration: '7 Days / 6 Nights',
    price: '$2,250',
    note: 'Scenic Whiskey Route · Barranco Wall',
  },
  {
    name: 'Lemosho Route',
    duration: '8 Days / 7 Nights',
    price: '$2,380',
    note: 'Shira Plateau · Highest Acclimatization',
  },
  {
    name: 'Marangu Route',
    duration: '6 Days / 5 Nights',
    price: '$1,850',
    note: 'Classic Approach · Mountain Huts',
  },
  {
    name: 'Rongai Route',
    duration: '7 Days / 6 Nights',
    price: '$2,000',
    note: 'Quiet Northern Wilderness · Drier Trail',
  },
  {
    name: 'Mount Meru (Arusha NP)',
    duration: '4 Days / 3 Nights',
    price: '$1,000',
    note: '4,562 m · Ideal Kilimanjaro Warm-Up',
  },
];

export function KilimanjaroFeatures() {
  return `
    <section
      id="kilimanjaro-guide"
      class="fig-kili-wrap"
      aria-labelledby="kili-section-heading"
    >
      <div class="fig-kili-banner">
        <img
          class="fig-kili-banner__bg"
          src="${kiliTeamPhoto}"
          alt="Deaf Safaris climbers celebrating above the clouds on Mount Kilimanjaro."
          width="1280"
          height="960"
          loading="lazy"
          decoding="async"
        />
        <div class="fig-kili-banner__shade" aria-hidden="true"></div>

        <div class="lux-container fig-kili-banner__inner">
          <p class="fig-kili-banner__script">Roof of Africa · 5,895 m</p>
          <h2 id="kili-section-heading" class="fig-kili-banner__title">
            Mount Kilimanjaro &amp; Mount Meru Expeditions
          </h2>
          <p class="fig-kili-banner__lead">
            A non-technical, high-altitude trek to Uhuru Peak — Africa’s highest summit and the
            world’s largest free-standing mountain. Every climb is led by our own Arusha mountain
            team in your preferred sign language.
          </p>
          <a class="fig-kili-banner__cta" href="#booking-request">
            Plan My Kilimanjaro Climb
          </a>
        </div>
      </div>

      <div class="fig-rates-band">
        <div class="lux-container">
          <div class="fig-rates-band__head">
            <p class="fig-why__eyebrow">Official Mountain Climbing Rates</p>
            <h3>Transparent Per-Person Summit Packages</h3>
          </div>
          <ul class="fig-rates-grid" role="list">
            ${mountainRates
              .map(
                (route) => `
              <li class="fig-rate-card">
                <span class="fig-rate-card__days">${route.duration}</span>
                <h4>${route.name}</h4>
                <p class="fig-rate-card__note">${route.note}</p>
                <div class="fig-rate-card__foot">
                  <span class="fig-rate-card__price"><strong>${route.price}</strong> / person</span>
                  <a class="lux-text-link" href="#booking-request">Book</a>
                </div>
              </li>
            `,
              )
              .join('')}
          </ul>
        </div>
      </div>
    </section>
  `;
}

export function initKilimanjaroFeatures() {
  return () => {};
}
