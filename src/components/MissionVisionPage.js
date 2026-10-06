export function MissionVisionPage() {
  return `
    <section class="mission-vision-page" id="mission-vision" aria-labelledby="mission-vision-heading" hidden>
      <div class="container mission-vision-page__inner">
        <div class="mission-vision-page__header">
          <p class="eyebrow">Our purpose</p>
          <h2 id="mission-vision-heading">Mission, vision &amp; values</h2>
          <p class="section-intro">We create journeys that feel personal, respectful and confidently planned — with clarity from the first conversation to the final day on the road.</p>
        </div>

        <div class="mission-vision-page__grid">
          <article class="mission-vision-page__card mission-vision-page__card--featured">
            <span class="mission-vision-page__tag">Mission</span>
            <h3>To help every traveller taste Tanzania with confidence, comfort and belonging.</h3>
            <p>Deaf Safaris designs experiences around your interests, pace and communication preferences so each journey feels clear, welcoming and intentional.</p>
            <ul>
              <li>Draft personalised routes around your goals and time.</li>
              <li>Make planning conversations easy, respectful and accessible.</li>
              <li>Create room for shared discovery, not rushed itineraries.</li>
            </ul>
          </article>

          <article class="mission-vision-page__card">
            <span class="mission-vision-page__tag">Vision</span>
            <h3>To become the trusted gateway for inclusive, memorable Tanzania adventures.</h3>
            <p>We want every traveller to feel confident exploring wildlife, culture and mountain landscapes in a way that feels thoughtful, joyful and well supported.</p>
          </article>
        </div>

        <div class="mission-vision-page__values" aria-label="Core values">
          <article class="mission-vision-page__value">
            <span>01</span>
            <h3>Shared discovery</h3>
            <p>We design trips that are meaningful together — with space to observe, ask and enjoy the moment.</p>
          </article>
          <article class="mission-vision-page__value">
            <span>02</span>
            <h3>Clear communication</h3>
            <p>From sign-language preferences to daily planning, clarity matters as much as the destination.</p>
          </article>
          <article class="mission-vision-page__value">
            <span>03</span>
            <h3>Respectful travel</h3>
            <p>We value local knowledge, slower exploration and journeys that leave a thoughtful footprint.</p>
          </article>
          <article class="mission-vision-page__value">
            <span>04</span>
            <h3>Real experiences</h3>
            <p>Every detail is shaped around what people genuinely want to feel, see and remember.</p>
          </article>
        </div>
      </div>
    </section>
  `;
}
