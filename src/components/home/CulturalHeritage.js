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
        <p class="culture-band__org">DEAF SAFARIS · ARUSHA, TANZANIA</p>
        <p class="culture-band__script">Living Heritage</p>

        <h2 id="cultural-heritage-heading" class="culture-band__poster-title">
          <span>TANZANIAN</span>
          <span>CULTURE</span>
        </h2>

        <p class="culture-band__lead">
          Experience <strong>diverse Tanzanian culture</strong> — Maasai traditions, Arusha art
          galleries, and Chagga coffee heritage shared directly in your sign language.
        </p>

        <div class="culture-band__pills" aria-label="Cultural tour highlights">
          <span class="culture-band__pill culture-band__pill--ochre">Maasai Boma Visits</span>
          <span class="culture-band__pill culture-band__pill--brown">Sign Language Guided</span>
          <span class="culture-band__pill culture-band__pill--forest">Local Artisans &amp; Coffee</span>
        </div>

        <div class="culture-band__actions">
          <a class="culture-band__cta" href="#place-culture">Explore Cultural Tours</a>
          <a class="culture-band__cta culture-band__cta--outline" href="#booking-request">
            Plan a Village Visit
          </a>
        </div>
      </div>
    </section>
  `;
}
