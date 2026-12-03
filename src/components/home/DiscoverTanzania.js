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
          <p class="discover-tanzania__kicker">
            <svg class="discover-tanzania__leaf" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
            <span>Where Adventure Meets the Wild!</span>
          </p>
          <h2 id="discover-tanzania-heading">Discover The Wonders Of Tanzania</h2>
          <p class="discover-tanzania__lead">
            At Deaf Safaris, we craft unforgettable safari experiences that immerse you in Tanzania’s breathtaking landscapes, diverse wildlife, and rich cultural heritage. With Deaf and signing guides, customized itineraries, and barrier-free visual communication, we ensure every journey is authentic and unforgettable.
          </p>

          <div class="discover-tanzania__features">
            <div class="discover-tanzania__feature">
              <div class="discover-tanzania__feature-icon" aria-hidden="true">
                <span class="discover-tanzania__dot"></span>
                <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 11V6a2 2 0 0 0-4 0v4" />
                  <path d="M14 10V4a2 2 0 0 0-4 0v6" />
                  <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
                  <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                </svg>
              </div>
              <h3>Sign Language Guided</h3>
              <p>Direct guidance in ASL, BSL, TSL, and International Sign so you never miss a single moment.</p>
            </div>

            <div class="discover-tanzania__feature">
              <div class="discover-tanzania__feature-icon" aria-hidden="true">
                <span class="discover-tanzania__dot"></span>
                <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M5 20a7 7 0 0 1 14 0" />
                  <path d="M16 11l2 2 4-4" />
                </svg>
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
