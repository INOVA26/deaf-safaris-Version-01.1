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
            Experience Tanzania’s iconic wildlife, Kilimanjaro trails, and vibrant local culture — guided effortlessly in your sign language.
          </p>

          <div class="discover-tanzania__features">
            <div class="discover-tanzania__feature">
              <div class="discover-tanzania__feature-icon" aria-hidden="true">
                <span class="material-symbols-rounded">sign_language</span>
              </div>
              <h3>Sign Language Guided</h3>
              <p>ASL, BSL, TSL, and International Sign with zero communication barriers.</p>
            </div>

            <div class="discover-tanzania__feature">
              <div class="discover-tanzania__feature-icon" aria-hidden="true">
                <span class="material-symbols-rounded">verified_user</span>
              </div>
              <h3>Trusted Travel Guides</h3>
              <p>Arusha-based WFR-certified team caring for every safari and climb.</p>
            </div>

            <div class="discover-tanzania__feature">
              <div class="discover-tanzania__feature-icon" aria-hidden="true">
                <span class="material-symbols-rounded">tune</span>
              </div>
              <h3>100% Tailor-Made</h3>
              <p>Private 4×4 itineraries shaped around your dates, comfort, and pace.</p>
            </div>

            <div class="discover-tanzania__feature">
              <div class="discover-tanzania__feature-icon" aria-hidden="true">
                <span class="material-symbols-rounded">forum</span>
              </div>
              <h3>Visual-First Care</h3>
              <p>Clear written briefings plus direct WhatsApp text or video support.</p>
            </div>
          </div>

          <a class="discover-tanzania__cta" href="#about">MORE ABOUT US</a>
        </div>
      </div>
    </section>
  `;
}
