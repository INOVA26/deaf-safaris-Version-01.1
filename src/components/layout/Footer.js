import logoUrl from '../../assets/images/deaf-safaris-logo-512.png';
import { ContactPrompt } from '../shared/ContactPrompt.js';

export function Footer() {
  return `
    <footer class="site-footer">
      <div class="site-footer__trim" aria-hidden="true"></div>
      <div class="container">
        <div class="site-footer__grid">
          <div class="site-footer__brand">
            <a class="reference-footer-brand" href="#home" aria-label="Deaf Safaris home">
              <img src="${logoUrl}" alt="Deaf Safaris" class="site-footer__logo" width="1774" height="887" loading="lazy" />
            </a>
            <p>Deaf-led Tanzania safaris, Mount Kilimanjaro climbs, and cultural journeys — experienced directly in ASL, BSL, TSL, and International Sign.</p>
            <ul class="site-footer__contact-list" role="list">
              <li>
                <a href="tel:+255693442933">+255 693 442 933</a>
              </li>
              <li>
                <a href="mailto:info@deafsafaris.co.tz">info@deafsafaris.co.tz</a>
              </li>
              <li>Arusha, Tanzania</li>
            </ul>
            <div class="site-footer__socials" aria-label="Deaf Safaris social channels">
              <a href="https://x.com/deafsafaris" target="_blank" rel="noopener noreferrer" aria-label="Follow Deaf Safaris on X">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://www.instagram.com/deafsafaris" target="_blank" rel="noopener noreferrer" aria-label="Follow Deaf Safaris on Instagram">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href="https://www.facebook.com/deafsafaris" target="_blank" rel="noopener noreferrer" aria-label="Follow Deaf Safaris on Facebook">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.29-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25v2.35H7.4v3.2h2.78V21z"/></svg>
              </a>
              <a href="https://wa.me/255693442933" target="_blank" rel="noopener noreferrer" aria-label="Message Deaf Safaris on WhatsApp">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.52 14.95L2 22l5.2-1.37A9.93 9.93 0 1 0 12.04 2Zm5.77 14.08c-.24.68-1.42 1.3-1.97 1.38-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.52.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.57.34.07.12.07.72-.17 1.4Z"/></svg>
              </a>
            </div>
          </div>

          <nav aria-label="Explore the website">
            <h2>Quick Navigation</h2>
            <a href="#traveller-destinations">All Destinations</a>
            <a href="#guides">About Our Guides</a>
            <a href="#mission-vision">Mission &amp; Vision</a>
            <a href="#certificates">Certificates</a>
            <a href="#enquiries">Custom Itineraries</a>
            <a href="#planning">Planning Your Journey</a>
          </nav>

          <nav aria-label="Planning resources">
            <h2>Expeditions</h2>
            <a href="#hero-planner" data-trip-destination="Serengeti">Serengeti &amp; Ngorongoro</a>
            <a href="#hero-planner" data-trip-destination="Kilimanjaro">Kilimanjaro Hiking</a>
            <a href="#travel-insights">Travel Insights</a>
            <a href="#reviews">Traveller Reviews</a>
            <a href="#traveller-destinations">Cultural Experiences</a>
          </nav>

          <div class="site-footer__status">
            <h2>Stay Connected</h2>
            <p>Receive seasonal safari dates, Kilimanjaro climb openings, and visual travel notes from Arusha.</p>
            <form class="site-footer__subscribe" data-footer-updates>
              <label class="sr-only" for="footer-email">Your email address</label>
              <input id="footer-email" name="email" type="email" autocomplete="email" placeholder="Your email address" required />
              <button class="button" type="submit">Join</button>
            </form>
            <small>Opens an email draft for you to send.</small>
            <div class="site-footer__mobile-contact">${ContactPrompt()}</div>
          </div>
        </div>

        <div class="site-footer__bottom">
          <p>&copy; ${new Date().getFullYear()} Deaf Safaris Tanzania · Founded in Arusha by Ernest Josephat.</p>
          <p class="site-footer__tagline">ASL · BSL · TSL · International Sign</p>
        </div>
      </div>
    </footer>
  `;
}

export function initFooter() {
  const form = document.querySelector('[data-footer-updates]');
  if (!form) return () => {};
  const onSubmit = (event) => {
    event.preventDefault();
    const email = new FormData(form).get('email');
    const body = encodeURIComponent(
      `Please send me Deaf Safaris travel updates at ${email}.`,
    );
    window.location.href = `mailto:info@deafsafaris.co.tz?subject=Travel%20updates&body=${body}`;
  };
  form.addEventListener('submit', onSubmit);
  return () => form.removeEventListener('submit', onSubmit);
}
