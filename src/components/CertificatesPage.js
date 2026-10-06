export function CertificatesPage() {
  return `
    <section class="certificates-page" id="certificates" aria-labelledby="certificates-heading" hidden>
      <div class="container certificates-page__inner">
        <div class="certificates-page__header">
          <p class="eyebrow">Our standards</p>
          <h2 id="certificates-heading">Certificate-ready travel standards</h2>
          <p class="section-intro">These are the trusted qualities we build every safari around — clear planning, local expertise, cultural respect and smooth support before and during travel.</p>
        </div>

        <div class="certificates-page__grid">
          <article class="certificates-page__card">
            <div class="certificates-page__icon" aria-hidden="true">✓</div>
            <span class="certificates-page__label">Accessible planning</span>
            <h3>Travel brief preparation</h3>
            <p>Every itinerary begins with your communication preferences, pace, dates, and destination interests to make planning clear and comfortable.</p>
          </article>

          <article class="certificates-page__card">
            <div class="certificates-page__icon" aria-hidden="true">★</div>
            <span class="certificates-page__label">Local expertise</span>
            <h3>Guide-led discovery</h3>
            <p>Our routes are shaped by local knowledge, trusted travel practice and the real rhythm of places worth exploring.</p>
          </article>

          <article class="certificates-page__card">
            <div class="certificates-page__icon" aria-hidden="true">✦</div>
            <span class="certificates-page__label">Responsible travel</span>
            <h3>Thoughtful journeys</h3>
            <p>We build time for wildlife, culture and scene-setting with care for hosts, communities and a slower, more meaningful experience.</p>
          </article>

          <article class="certificates-page__card">
            <div class="certificates-page__icon" aria-hidden="true">▣</div>
            <span class="certificates-page__label">Support &amp; follow-up</span>
            <h3>Planning clarity</h3>
            <p>After the first brief, we continue with practical guidance so travellers feel informed, prepared and ready for the next step.</p>
          </article>
        </div>
      </div>
    </section>
  `;
}
