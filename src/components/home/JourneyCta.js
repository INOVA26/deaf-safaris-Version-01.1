import leopardCutout from '../../assets/images/brand-icons/leopard-cutout.png';

export function JourneyCta() {
  return `
    <section
      id="journey-cta"
      class="lux-contacts"
      aria-labelledby="journey-cta-heading"
    >
      <div class="lux-container lux-contacts__grid">
        <div class="lux-contacts__card">
          <h2 id="journey-cta-heading">Contacts</h2>
          <div class="lux-contacts__dots" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          <p class="lux-contacts__lead">
            We will be happy to answer any questions regarding your safari or Kilimanjaro climb and
            plan the most comfortable, barrier-free tour for you.
          </p>

          <dl class="lux-contacts__rows">
            <div class="lux-contacts__row">
              <dt>Address</dt>
              <dd>Kaloleni, Arusha<br />Tanzania, East Africa</dd>
            </div>
            <div class="lux-contacts__row">
              <dt>Hours</dt>
              <dd>Monday – Saturday: 8:00 AM – 6:00 PM<br />Sunday: 9:00 AM – 4:00 PM (EAT)</dd>
            </div>
            <div class="lux-contacts__row">
              <dt>Contact</dt>
              <dd>
                <a
                  href="https://wa.me/255693442933?text=Hello%20Deaf%20Safaris%2C%20I%20would%20like%20to%20plan%20a%20Tanzania%20safari."
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="journey_whatsapp_click"
                >+255 693 442 933</a><br />
                <a
                  href="mailto:info.deafsafaris@gmail.com?subject=Plan%20My%20Tanzania%20Safari"
                  data-track="journey_email_click"
                >info.deafsafaris@gmail.com</a>
              </dd>
            </div>
          </dl>
        </div>

        <div class="lux-contacts__media" aria-hidden="true">
          <img
            src="${leopardCutout}"
            alt=""
            width="560"
            height="560"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  `;
}
