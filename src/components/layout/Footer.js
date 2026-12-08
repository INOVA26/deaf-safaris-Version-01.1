import logoUrl from '../../assets/images/deaf-safaris-logo-512.png';

export function Footer() {
  return `
    <footer class="site-footer">
      <div class="site-footer__main">
        <div class="container">
          <div class="site-footer__top">
            <div class="site-footer__brand">
              <a class="reference-footer-brand" href="#home" aria-label="Deaf Safaris home">
                <img
                  src="${logoUrl}"
                  alt="Deaf Safaris"
                  class="site-footer__logo"
                  width="1774"
                  height="887"
                  loading="lazy"
                />
              </a>
              <p class="site-footer__established">DEAF-LED · ARUSHA, TANZANIA</p>
            </div>

            <div class="site-footer__office">
              <h2>Arusha Office</h2>
              <ul class="site-footer__details" role="list">
                <li>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.25"/></svg>
                  <span>Arusha, Tanzania</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
                  <a href="mailto:info@deafsafaris.co.tz">info@deafsafaris.co.tz</a>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>
                  <a href="tel:+255693442933">+255 693 442 933</a>
                </li>
              </ul>
            </div>

            <div class="site-footer__office">
              <h2>Direct Bookings &amp; Sign</h2>
              <ul class="site-footer__details" role="list">
                <li>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/></svg>
                  <span>ASL · BSL · TSL · International Sign</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="m16 10 5-3v10l-5-3z"/></svg>
                  <a href="#booking-request">Book a Video Call in Sign</a>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>
                  <a href="https://wa.me/255693442933" target="_blank" rel="noopener noreferrer">WhatsApp Support</a>
                </li>
              </ul>
            </div>
          </div>

          <div class="site-footer__newsletter">
            <p class="site-footer__newsletter-label">
              Sign up to our newsletter to receive trip ideas, guides, and destination inspiration straight to your inbox:
            </p>
            <form class="site-footer__pill-form" data-footer-updates>
              <div class="site-footer__pill-field">
                <label class="sr-only" for="footer-first-name">First Name</label>
                <input
                  id="footer-first-name"
                  name="firstName"
                  type="text"
                  autocomplete="given-name"
                  placeholder="First Name"
                />
              </div>
              <div class="site-footer__pill-field">
                <label class="sr-only" for="footer-last-name">Last Name</label>
                <input
                  id="footer-last-name"
                  name="lastName"
                  type="text"
                  autocomplete="family-name"
                  placeholder="Last Name"
                />
              </div>
              <div class="site-footer__pill-field site-footer__pill-field--email">
                <label class="sr-only" for="footer-email">Email Address</label>
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  autocomplete="email"
                  placeholder="Email Address"
                  required
                />
              </div>
              <button class="site-footer__pill-submit" type="submit">SIGN ME UP</button>
            </form>
          </div>
        </div>
      </div>

      <div class="site-footer__bar">
        <div class="container site-footer__bar-inner">
          <p class="site-footer__legal">
            &copy; ${new Date().getFullYear()} Deaf Safaris Tanzania
            <span aria-hidden="true">|</span>
            <a href="#traveller-destinations">Destinations</a>
            <span aria-hidden="true">|</span>
            <a href="#mission-vision">Mission &amp; Vision</a>
            <span aria-hidden="true">|</span>
            <a href="#booking-request">Booking</a>
            <span aria-hidden="true">|</span>
            Created by
            <a
              href="https://eightrise.com"
              target="_blank"
              rel="noopener noreferrer"
              class="site-footer__credit"
            >eightrise.com</a>
          </p>

          <div class="site-footer__bar-socials" aria-label="Deaf Safaris social channels">
            <a href="https://www.facebook.com/deafsafaris" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.29-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25v2.35H7.4v3.2h2.78V21z"/></svg>
            </a>
            <a href="https://www.instagram.com/deafsafaris" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="https://x.com/deafsafaris" target="_blank" rel="noopener noreferrer" aria-label="X">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://wa.me/255693442933" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.52 14.95L2 22l5.2-1.37A9.93 9.93 0 1 0 12.04 2Zm5.77 14.08c-.24.68-1.42 1.3-1.97 1.38-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.52.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.57.34.07.12.07.72-.17 1.4Z"/></svg>
            </a>
          </div>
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
    const data = new FormData(form);
    const name = [data.get('firstName'), data.get('lastName')]
      .map((part) => String(part || '').trim())
      .filter(Boolean)
      .join(' ');
    const email = data.get('email');
    const body = encodeURIComponent(
      `Please send me Deaf Safaris travel updates at ${email}${name ? ` (${name})` : ''}.`,
    );
    window.location.href = `mailto:info@deafsafaris.co.tz?subject=Travel%20updates&body=${body}`;
  };
  form.addEventListener('submit', onSubmit);
  return () => form.removeEventListener('submit', onSubmit);
}
