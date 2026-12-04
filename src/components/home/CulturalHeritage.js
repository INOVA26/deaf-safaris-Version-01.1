export function CulturalHeritage() {
  return `
    <section
      id="cultural-heritage"
      class="culture-band"
      aria-labelledby="cultural-heritage-heading"
    >
      <div class="culture-band__trim culture-band__trim--top" aria-hidden="true"></div>

      <div class="culture-band__inner">
        <p class="culture-band__eyebrow">Living Heritage · Arusha, Tanzania</p>

        <h2 id="cultural-heritage-heading" class="culture-band__poster-title">
          TANZANIAN CULTURE
        </h2>

        <p class="culture-band__lead">
          Step beyond the game drive into Maasai bomas, Arusha art studios, and Chagga coffee
          farms — shared directly in your sign language.
        </p>

        <ul class="culture-band__pillars" role="list">
          <li>
            <span class="culture-band__num">01</span>
            <strong>Maasai Bomas</strong>
            <span>Beadwork, stories &amp; living traditions</span>
          </li>
          <li>
            <span class="culture-band__num">02</span>
            <strong>Arusha Art &amp; Craft</strong>
            <span>Carvings, Tingatinga &amp; local makers</span>
          </li>
          <li>
            <span class="culture-band__num">03</span>
            <strong>Chagga Villages</strong>
            <span>Highland coffee &amp; warm hospitality</span>
          </li>
        </ul>

        <div class="culture-band__actions">
          <a class="culture-band__cta" href="#place-culture">Explore Cultural Tours</a>
          <a class="culture-band__cta culture-band__cta--outline" href="#booking-request">
            Plan a Village Visit
          </a>
        </div>
      </div>

      <div class="culture-band__trim culture-band__trim--bottom" aria-hidden="true"></div>
    </section>
  `;
}
