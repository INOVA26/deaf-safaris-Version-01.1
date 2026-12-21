import quoteBg from '../../assets/images/destinations/culture-2.jpg';
import adventureBg from '../../assets/images/hero-tanzania-safari.jpg';

export function ParallaxQuoteBand() {
  return `
    <section
      class="amani-parallax amani-parallax--quote"
      style="--amani-bg: url('${quoteBg}')"
      aria-label="Travel philosophy"
    >
      <div class="amani-parallax__scrim" aria-hidden="true"></div>
      <div class="lux-container amani-parallax__inner">
        <blockquote class="amani-parallax__blockquote">
          “Nobody can discover the world for somebody else. Only when we experience Africa together
          — without communication barriers — does it become common ground and a lifelong bond.”
        </blockquote>
        <p class="amani-parallax__cite">— Deaf Safaris · Arusha, Tanzania</p>
      </div>
    </section>
  `;
}

export function ParallaxAdventureBand() {
  return `
    <section class="amani-horizons" aria-labelledby="amani-horizons-heading">
      <div class="amani-horizons__intro">
        <div class="lux-container amani-horizons__intro-inner">
          <p class="amani-horizons__kicker">Expand Your Horizons with</p>
          <h2 id="amani-horizons-heading" class="amani-horizons__script">The Ultimate Adventure</h2>
          <p class="amani-horizons__copy">
            Travelling is a time to slow down, reflect, and truly see the wild. Whether you dream of
            standing on Mount Kilimanjaro, witnessing the Great Migration, or meeting Deaf artisans
            in Arusha — our local team tailors every journey to your sign language and pace.
          </p>
        </div>
      </div>

      <div
        class="amani-parallax amani-parallax--cta"
        style="--amani-bg: url('${adventureBg}')"
      >
        <div class="amani-parallax__scrim amani-parallax__scrim--soft" aria-hidden="true"></div>
        <div class="lux-container amani-parallax__inner">
          <a class="amani-outline-btn" href="#traveller-destinations">Explore Destinations</a>
        </div>
      </div>
    </section>
  `;
}
