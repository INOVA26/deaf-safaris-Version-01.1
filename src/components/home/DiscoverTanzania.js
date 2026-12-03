import elephantsPhoto from '../../assets/images/safari-elephants.jpg';
import giraffesPhoto from '../../assets/images/savannah-giraffes.jpg';

export function DiscoverTanzania() {
  return `
    <section id="discover-tanzania" class="discover-tanzania" aria-labelledby="discover-tanzania-heading">
      <div class="discover-tanzania__inner">
        <div class="discover-tanzania__collage">
          <div class="discover-tanzania__ribbon" aria-hidden="true">
            <span>Deaf-Led · Barrier-Free</span>
          </div>
          <figure class="discover-tanzania__photo discover-tanzania__photo--back">
            <img src="${giraffesPhoto}" alt="Giraffes standing across the golden Tanzanian savannah." width="640" height="820" loading="lazy" decoding="async" />
          </figure>
          <figure class="discover-tanzania__photo discover-tanzania__photo--front">
            <img src="${elephantsPhoto}" alt="Wild African elephants walking closely along a Tanzania safari track." width="640" height="820" loading="lazy" decoding="async" />
          </figure>
          <div class="discover-tanzania__stat-card">
            <strong>4+</strong>
            <span>Sign Languages<br />Supported</span>
          </div>
        </div>

        <div class="discover-tanzania__content">
          <p class="discover-tanzania__kicker">Where Adventure Meets the Wild!</p>
          <h2 id="discover-tanzania-heading">Discover The Wonders Of Tanzania</h2>
          <p class="discover-tanzania__lead">
            At Deaf Safaris, we craft unforgettable safari experiences that immerse you in Tanzania’s breathtaking landscapes, diverse wildlife, and rich cultural heritage. With Deaf and signing guides, customized itineraries, and barrier-free visual communication, we ensure every journey is authentic and unforgettable.
          </p>

          <div class="discover-tanzania__features">
            <div class="discover-tanzania__feature">
              <div class="discover-tanzania__feature-icon" aria-hidden="true">
                <span class="material-symbols-rounded">sign_language</span>
              </div>
              <h3>Sign Language Guided</h3>
              <p>Direct guidance in ASL, BSL, TSL, and International Sign so you never miss a single moment.</p>
            </div>

            <div class="discover-tanzania__feature">
              <div class="discover-tanzania__feature-icon" aria-hidden="true">
                <span class="material-symbols-rounded">verified_user</span>
              </div>
              <h3>Trusted Travel Guides</h3>
              <p>Our Arusha-based WFR-certified team cares for every detail of your safari and climb.</p>
            </div>
          </div>

          <a class="discover-tanzania__cta" href="#about">MORE ABOUT US</a>
        </div>
      </div>
    </section>
  `;
}
