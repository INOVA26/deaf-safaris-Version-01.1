import logoUrl from '../../assets/images/deaf-safaris-logo-512.png';

export function Footer() {
  return `
    <footer class="site-footer lux-footer">
      <div class="lux-container">
        <div class="lux-footer__subscribe">
          <a class="lux-footer__brand" href="#home" aria-label="Deaf Safaris home">
            <img
              src="${logoUrl}"
              alt="Deaf Safaris Tanzania"
              width="180"
              height="90"
              loading="lazy"
            />
          </a>
          <form class="lux-footer__form" data-footer-updates>
            <label class="lux-footer__form-label" for="footer-email">Subscribe now</label>
            <div class="lux-footer__form-row">
              <input
                id="footer-email"
                name="email"
                type="email"
                autocomplete="email"
                placeholder="Your email"
                required
              />
              <button type="submit">Subscribe</button>
            </div>
          </form>
        </div>

        <div class="lux-footer__grid">
          <div class="lux-footer__col">
            <h2>About</h2>
            <p>
              Founded in Arusha by CEO Ernest Josephat, Deaf Safaris is Tanzania’s Deaf-led
              outfitter for barrier-free Mount Kilimanjaro climbs and tailor-made wildlife safaris
              guided directly in ASL, BSL, TSL, and International Sign.
            </p>
          </div>

          <div class="lux-footer__col">
            <h2>Links</h2>
            <ul class="lux-footer__links" role="list">
              <li><a href="#about">About Us</a></li>
              <li><a href="#place-kilimanjaro">Kilimanjaro Climbs</a></li>
              <li><a href="#traveller-destinations">National Parks</a></li>
              <li><a href="#place-culture">Cultural Tours</a></li>
              <li><a href="#booking-request">Book Now</a></li>
            </ul>
          </div>

          <div class="lux-footer__col">
            <h2>Working Hours</h2>
            <p>Our Arusha team is ready to plan your safari or climb via text or video call in sign.</p>
            <p class="lux-footer__hours">
              Mon – Fri: 8:00 AM – 6:00 PM EAT<br />
              Sat – Sun: 9:00 AM – 4:00 PM EAT<br />
              24/7 WhatsApp Support
            </p>
          </div>

          <div class="lux-footer__col">
            <h2>Get In Touch</h2>
            <ul class="lux-footer__contact" role="list">
              <li>
                <span class="material-symbols-rounded" aria-hidden="true">location_on</span>
                <span>Kaloleni, Arusha, Tanzania</span>
              </li>
              <li>
                <span class="material-symbols-rounded" aria-hidden="true">mail</span>
                <a href="mailto:info.deafsafaris@gmail.com">info.deafsafaris@gmail.com</a>
              </li>
              <li>
                <span class="material-symbols-rounded" aria-hidden="true">call</span>
                <a href="tel:+255693442933">+255 693 442 933</a>
              </li>
            </ul>
            <div class="lux-footer__socials" aria-label="Deaf Safaris social channels">
              <a href="https://wa.me/255693442933" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.52 14.95L2 22l5.2-1.37A9.93 9.93 0 1 0 12.04 2Zm5.77 14.08c-.24.68-1.42 1.3-1.97 1.38-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.52.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.57.34.07.12.07.72-.17 1.4Z"/></svg>
              </a>
              <a href="https://www.instagram.com/deafsafaris" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href="https://www.facebook.com/deafsafaris" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.29-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25v2.35H7.4v3.2h2.78V21z"/></svg>
              </a>
              <a href="https://x.com/deafsafaris" target="_blank" rel="noopener noreferrer" aria-label="X">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="lux-footer__bottom">
        <div class="lux-container lux-footer__bottom-inner">
          <p>
            &copy; ${new Date().getFullYear()} Deaf Safaris Tanzania. All Rights Reserved.
            <span aria-hidden="true">·</span>
            Created by
            <a href="https://eightrise.com" target="_blank" rel="noopener noreferrer">eightrise.com</a>
          </p>
          <a class="lux-footer__top-btn" href="#home" aria-label="Back to top">
            <span class="material-symbols-rounded" aria-hidden="true">arrow_upward</span>
          </a>
        </div>
      </div>
    </footer>
  `;
}

export function initFooter() {
  const form = document.querySelector('[data-footer-updates]');
  if (!form) return () => {};
  const button = form.querySelector('button[type="submit"]');
  const onSubmit = async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const email = String(data.get('email') || '').trim();
    if (!email) return;

    if (button) {
      button.disabled = true;
      button.textContent = 'Sending...';
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '01d3b84b-b493-4e3a-a138-80a8f2a61ff1',
          from_name: 'Deaf Safaris Website',
          email,
          replyto: email,
          subject: '[Deaf Safaris Website] Newsletter Subscription',
          message: `Please send Deaf Safaris travel updates to ${email}.`,
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.success) throw new Error(result.message || `HTTP ${res.status}`);
      form.reset();
      if (button) button.textContent = 'Subscribed!';
    } catch {
      const body = encodeURIComponent(
        `Please send me Deaf Safaris travel updates at ${email}.`,
      );
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=info.deafsafaris@gmail.com&su=Travel%20updates&body=${body}`,
        '_blank',
        'noopener,noreferrer',
      );
      if (button) button.textContent = 'Subscribe';
    } finally {
      if (button) {
        button.disabled = false;
        window.setTimeout(() => {
          button.textContent = 'Subscribe';
        }, 3000);
      }
    }
  };
  form.addEventListener('submit', onSubmit);
  return () => form.removeEventListener('submit', onSubmit);
}
