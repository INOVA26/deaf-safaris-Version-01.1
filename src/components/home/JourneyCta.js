export function JourneyCta() {
  return `
    <section
      id="journey-cta"
      class="journey-cta"
      aria-labelledby="journey-cta-heading"
    >
      <div class="journey-cta__glow" aria-hidden="true"></div>
      <div class="journey-cta__grain" aria-hidden="true"></div>

      <div class="journey-cta__inner">
        <p class="journey-cta__script">Your journey begins here</p>
        <h2 id="journey-cta-heading">Tell us your dream. We’ll plan the rest.</h2>
        <p class="journey-cta__lead">
          Message us on WhatsApp, send an email, or book a video call in sign language.
        </p>

        <div class="journey-cta__actions">
          <a
            class="journey-cta__btn journey-cta__btn--primary"
            href="https://wa.me/255693442933?text=Hello%20Deaf%20Safaris%2C%20I%20would%20like%20to%20plan%20a%20Tanzania%20safari."
            target="_blank"
            rel="noopener noreferrer"
            data-track="journey_whatsapp_click"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.52 14.95L2 22l5.2-1.37A9.93 9.93 0 1 0 12.04 2Zm5.77 14.08c-.24.68-1.42 1.3-1.97 1.38-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.52.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.57.34.07.12.07.72-.17 1.4Z"/></svg>
            <span>WhatsApp Us</span>
          </a>

          <a
            class="journey-cta__btn journey-cta__btn--outline"
            href="mailto:info@deafsafaris.co.tz?subject=Plan%20My%20Tanzania%20Safari"
            data-track="journey_email_click"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
            <span>Email Us</span>
          </a>

          <a
            class="journey-cta__btn journey-cta__btn--gold"
            href="#booking-request"
            data-track="journey_video_call_click"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="m16 10 5-3v10l-5-3z"/></svg>
            <span>Video Call in Sign</span>
          </a>
        </div>

        <ul class="journey-cta__meta" role="list" aria-label="Direct communication assurance">
          <li>ASL · BSL · TSL · International Sign</li>
          <li>Direct Arusha Team</li>
          <li>No Payment Required</li>
        </ul>
      </div>
    </section>
  `;
}
