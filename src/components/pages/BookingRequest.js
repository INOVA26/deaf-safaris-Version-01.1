import { destinations } from '../../data/destinations.js';
import teamKiliPhoto from '../../assets/images/hero/hero-real-kili-team.jpg';

const WHATSAPP_NUMBER = '255693442933';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '01d3b84b-b493-4e3a-a138-80a8f2a61ff1';

const SIGN_LANGUAGES = [
  'ASL (American Sign Language)',
  'BSL (British Sign Language)',
  'Tanzanian SL (TSL)',
  'International Sign',
  'None / Written communication',
  'Other',
];

const FEATURED_PACKAGES = [
  '8-Day Lemosho Kilimanjaro ($2,380/person)',
  '7-Day Machame Kilimanjaro ($2,250/person)',
  '6-Day Marangu Kilimanjaro ($1,850/person)',
  '7-Day Rongai Kilimanjaro ($2,000/person)',
  '4-Day Mount Meru Climb ($1,000/person)',
  '5-Day Northern Circuit Safari (from $1,550/person)',
  '3-Day Tanzania Safari (from $600/person)',
];

const SUPPORT_DOSSIER = [
  {
    num: '01',
    kicker: 'Health & Altitude Safety',
    title: 'Daily Medical Checks & Emergency Oxygen',
    copy: 'Every Kilimanjaro climb is led by Wilderness First Responder–certified signing guides. We check your pulse and blood-oxygen saturation (SpO₂) twice daily, carry bottled emergency oxygen and a full mountain medical kit as standard, and pace every route for safe acclimatization.',
  },
  {
    num: '02',
    kicker: 'Gear & Cold-Weather Clothing',
    title: 'Arusha Gear Rental & Pre-Climb Kit Check',
    copy: 'Travelling light? We provide clean, expedition-grade cold-weather clothing and mountain gear rental right in Arusha — including sub-zero down jackets, −15 °C sleeping bags, trekking poles, gaiters, rain shells, and summit gloves, checked together at your pre-climb briefing.',
  },
  {
    num: '03',
    kicker: 'Lodges, Camps & Hotels',
    title: 'Hand-Picked Accommodation Throughout',
    copy: 'Rest comfortably before and after your trek in vetted Arusha hotels. On Kilimanjaro we supply four-season mountain tents (or cosy A-frame huts on the Marangu Route); on safari, choose between classic safari lodges, tented camps, or luxury wilderness retreats.',
  },
  {
    num: '04',
    kicker: 'All-Inclusive Logistics',
    title: 'Private 4×4, Park Fees & Fresh Meals',
    copy: 'Every package includes Kilimanjaro Airport (JRO) transfers, private pop-up roof 4×4 Land Cruisers, all TANAPA national park and Ngorongoro Crater fees, freshly cooked hot meals, purified drinking water, and direct sign language guiding from arrival to departure.',
  },
];

const MOUNTAIN_RATES = [
  { route: 'Lemosho Route (8 Days / 7 Nights)', rate: '$2,380 / person' },
  { route: 'Machame Route (7 Days / 6 Nights)', rate: '$2,250 / person' },
  { route: 'Rongai Route (7 Days / 6 Nights)', rate: '$2,000 / person' },
  { route: 'Marangu Route (6 Days / 5 Nights)', rate: '$1,850 / person' },
  { route: 'Mount Meru, Arusha N.P. (4 Days / 3 Nights)', rate: '$1,000 / person' },
];

const SAFARI_RATES = [
  { tier: '5-Day / 4-Night Safari · 1 Traveller', rate: '$2,300 / person' },
  { tier: '5-Day / 4-Night Safari · 4 Travellers', rate: '$1,650 / person' },
  { tier: '5-Day / 4-Night Safari · 6 Travellers', rate: '$1,550 / person' },
  { tier: '3-Day / 2-Night Safari · 1 Traveller', rate: '$1,300 / person' },
  { tier: '3-Day / 2-Night Safari · 4 Travellers', rate: '$860 / person' },
  { tier: '3-Day / 2-Night Safari · 6 Travellers', rate: '$600 / person' },
];

function formatBookingMessage(values) {
  const lines = [
    'Hello Deaf Safaris! I would like to request a safari or Kilimanjaro booking:',
    `Full name: ${values.fullName}`,
    `Country: ${values.country}`,
    `Email: ${values.email}`,
    `Safari / Route: ${values.safari}`,
    `Travel date: ${values.travelDate}`,
    `Adults: ${values.adults}`,
    `Children: ${values.children}`,
    `Deaf or hard of hearing in group: ${values.deafOrHardOfHearing}`,
    `Preferred sign language: ${values.signLanguage}`,
  ];
  if (values.supportNeeds.length) {
    lines.push(`Requested support: ${values.supportNeeds.join(', ')}`);
  }
  if (values.message) {
    lines.push(`Message / special requests: ${values.message}`);
  }
  return lines.join('\n');
}

/**
 * Expedition booking & concierge page with full Kilimanjaro/Safari support dossier,
 * transparent official rates, WhatsApp handoff, and direct email option.
 */
export function BookingRequest() {
  const safariOptions = [
    ...FEATURED_PACKAGES,
    ...destinations.map((place) => place.name),
    'Not sure yet / custom trip',
  ];

  return `
    <section class="booking-section lux-book-page" id="booking-request" aria-labelledby="booking-heading">
      <div class="lux-container">
        <div class="lux-book-split">
          <aside class="lux-book-dossier">
            <p class="lux-book-dossier__script">Expedition Concierge · Arusha</p>
            <h2 id="booking-heading" class="lux-book-dossier__title">
              Plan &amp; Book Your Tanzania Journey
            </h2>
            <p class="lux-book-dossier__lead">
              Every Kilimanjaro climb and Northern Circuit safari is planned directly by Ernest’s
              Deaf-led team in Arusha — no middlemen, no phone calls required, and zero deposit
              needed just to check dates and availability.
            </p>

            <figure class="lux-book-dossier__photo">
              <img
                src="${teamKiliPhoto}"
                alt="Deaf Safaris climbers and guides celebrating together on Mount Kilimanjaro."
                width="720"
                height="480"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <strong>100% Arusha-Operated · Deaf-Led Team</strong>
                <span>Guided directly in ASL, BSL, TSL &amp; International Sign</span>
              </figcaption>
            </figure>

            <ul class="lux-book-assurances" role="list" aria-label="Booking assurances">
              <li>
                <span class="lux-book-assurances__num">01</span>
                <div>
                  <strong>Clear Text &amp; Sign Video Planning</strong>
                  <p>Confirm every itinerary detail over WhatsApp text, email, or sign language video call — never a voice phone call.</p>
                </div>
              </li>
              <li>
                <span class="lux-book-assurances__num">02</span>
                <div>
                  <strong>Pre-Climb Health &amp; Gear Briefing</strong>
                  <p>Full Arusha kit check, cold-weather clothing rental, and twice-daily blood-oxygen checks included for Kilimanjaro climbers.</p>
                </div>
              </li>
              <li>
                <span class="lux-book-assurances__num">03</span>
                <div>
                  <strong>Zero Payment to Request a Quote</strong>
                  <p>Check open dates, group rates, and lodge options with no obligation until your itinerary feels 100% right.</p>
                </div>
              </li>
            </ul>

            <div class="lux-book-direct">
              <p class="lux-book-direct__label">Prefer to message Ernest directly?</p>
              <div class="lux-book-direct__links">
                <a
                  href="https://wa.me/${WHATSAPP_NUMBER}"
                  target="_blank"
                  rel="noopener noreferrer"
                >WhatsApp: +255 693 442 933</a>
                <a href="mailto:info.deafsafaris@gmail.com?subject=Booking%20Inquiry">info.deafsafaris@gmail.com</a>
              </div>
            </div>
          </aside>

          <div class="booking-card lux-book-form-card">
            <form id="booking-form" class="booking-form" novalidate aria-describedby="booking-privacy">
              <div class="booking-form__alert" id="booking-error-summary" role="alert" hidden></div>

              <div class="booking-group">
                <p class="booking-group__label"><span class="booking-group__num">01</span> Your Details</p>
                <div class="booking-form__grid">
                  <div class="booking-field">
                    <label for="booking-name">Full name <span class="booking-required" aria-hidden="true">*</span></label>
                    <input
                      id="booking-name"
                      name="fullName"
                      type="text"
                      required
                      autocomplete="name"
                      maxlength="120"
                      placeholder="e.g. Amina Hassan"
                      aria-describedby="booking-name-error"
                    />
                    <p class="booking-field__error" id="booking-name-error" hidden></p>
                  </div>

                  <div class="booking-field">
                    <label for="booking-country">Country <span class="booking-required" aria-hidden="true">*</span></label>
                    <input
                      id="booking-country"
                      name="country"
                      type="text"
                      required
                      autocomplete="country-name"
                      maxlength="100"
                      placeholder="e.g. United States, UK, Tanzania"
                      aria-describedby="booking-country-error"
                    />
                    <p class="booking-field__error" id="booking-country-error" hidden></p>
                  </div>

                  <div class="booking-field booking-field--wide">
                    <label for="booking-email">Email <span class="booking-required" aria-hidden="true">*</span></label>
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      required
                      autocomplete="email"
                      maxlength="160"
                      placeholder="you@example.com"
                      aria-describedby="booking-email-error"
                    />
                    <p class="booking-field__error" id="booking-email-error" hidden></p>
                  </div>
                </div>
              </div>

              <div class="booking-group">
                <p class="booking-group__label"><span class="booking-group__num">02</span> Trip &amp; Group</p>
                <div class="booking-form__grid">
                  <div class="booking-field booking-field--wide">
                    <label for="booking-safari">Which safari or Kilimanjaro route</label>
                    <select id="booking-safari" name="safari">
                      ${safariOptions.map((option) => `<option value="${option}">${option}</option>`).join('')}
                    </select>
                  </div>

                  <div class="booking-field">
                    <label for="booking-date">Travel date <span class="booking-required" aria-hidden="true">*</span></label>
                    <input
                      id="booking-date"
                      name="travelDate"
                      type="date"
                      required
                      aria-describedby="booking-date-error"
                    />
                    <p class="booking-field__error" id="booking-date-error" hidden></p>
                  </div>

                  <div class="booking-field">
                    <label for="booking-adults">Adults <span class="booking-required" aria-hidden="true">*</span></label>
                    <input
                      id="booking-adults"
                      name="adults"
                      type="number"
                      min="1"
                      max="99"
                      step="1"
                      value="2"
                      required
                      aria-describedby="booking-adults-error"
                    />
                    <p class="booking-field__error" id="booking-adults-error" hidden></p>
                  </div>

                  <div class="booking-field">
                    <label for="booking-children">Children</label>
                    <input
                      id="booking-children"
                      name="children"
                      type="number"
                      min="0"
                      max="99"
                      step="1"
                      value="0"
                    />
                  </div>
                </div>
              </div>

              <div class="booking-group">
                <p class="booking-group__label"><span class="booking-group__num">03</span> Sign Language, Gear &amp; Support</p>
                <div class="booking-form__grid">
                  <fieldset class="booking-fieldset booking-field--wide">
                    <legend>Is anyone in the group Deaf or hard of hearing?</legend>
                    <div class="booking-radio-row">
                      <label class="booking-radio">
                        <input type="radio" name="deafOrHardOfHearing" value="Yes" checked />
                        <span>Yes</span>
                      </label>
                      <label class="booking-radio">
                        <input type="radio" name="deafOrHardOfHearing" value="No" />
                        <span>No</span>
                      </label>
                    </div>
                  </fieldset>

                  <div class="booking-field booking-field--wide">
                    <label for="booking-sign-language">Preferred sign language</label>
                    <select id="booking-sign-language" name="signLanguage">
                      ${SIGN_LANGUAGES.map((lang) => `<option value="${lang}">${lang}</option>`).join('')}
                    </select>
                  </div>

                  <fieldset class="booking-fieldset booking-field--wide">
                    <legend>Helpful trip support needed (optional)</legend>
                    <div class="lux-book-checks">
                      <label class="lux-book-check">
                        <input type="checkbox" name="supportNeeds" value="Kilimanjaro gear & cold-weather clothing rental" />
                        <span>Kilimanjaro gear &amp; cold-weather clothing rental</span>
                      </label>
                      <label class="lux-book-check">
                        <input type="checkbox" name="supportNeeds" value="Arusha hotel before & after trip" />
                        <span>Arusha hotel before &amp; after trip</span>
                      </label>
                      <label class="lux-book-check">
                        <input type="checkbox" name="supportNeeds" value="Kilimanjaro Airport (JRO) pickup" />
                        <span>Kilimanjaro Airport (JRO) pickup</span>
                      </label>
                      <label class="lux-book-check">
                        <input type="checkbox" name="supportNeeds" value="Luxury lodges / tented camps upgrade" />
                        <span>Luxury lodges / tented camps upgrade</span>
                      </label>
                    </div>
                  </fieldset>

                  <div class="booking-field booking-field--wide">
                    <label for="booking-message">Message / special requests <span class="booking-optional">(optional)</span></label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows="3"
                      maxlength="1500"
                      placeholder="Share dietary requirements, preferred pace, photography goals, or questions about altitude checks and gear..."
                    ></textarea>
                  </div>
                </div>
              </div>

              <p id="booking-privacy" class="booking-form__privacy">
                Choose WhatsApp for instant chat with Ernest, or send your request directly to our Arusha email inbox.
              </p>

              <div class="booking-form__actions lux-book-actions">
                <button
                  class="button booking-form__submit"
                  type="submit"
                  data-track="booking_submit"
                >
                  Send booking request
                </button>
                <button
                  class="lux-book-email-btn"
                  type="button"
                  data-booking-email-submit
                >
                  Email Request to Ernest
                </button>
              </div>

              <div
                class="booking-form__confirmation"
                id="booking-confirmation"
                role="status"
                aria-live="polite"
                hidden
              ></div>
            </form>
          </div>
        </div>
      </div>

      <div class="lux-book-support">
        <div class="lux-container">
          <header class="lux-book-support__head">
            <p class="lux-book-support__eyebrow">Everything Taken Care Of</p>
            <h3>Full Kilimanjaro &amp; Safari Support</h3>
            <p>
              From twice-daily mountain health checks and summit clothing rental to hand-picked lodges
              and private 4×4 Land Cruisers, our Arusha team handles every detail.
            </p>
          </header>

          <div class="lux-book-support__grid">
            ${SUPPORT_DOSSIER.map(
              (item) => `
              <article class="lux-book-support__card">
                <div class="lux-book-support__meta">
                  <span class="lux-book-support__num">${item.num}</span>
                  <span class="lux-book-support__kicker">${item.kicker}</span>
                </div>
                <h4>${item.title}</h4>
                <p>${item.copy}</p>
              </article>
            `,
            ).join('')}
          </div>
        </div>
      </div>

      <div class="lux-book-rates">
        <div class="lux-container">
          <header class="lux-book-rates__head">
            <p class="lux-book-rates__eyebrow">Transparent Local Arusha Pricing</p>
            <h3>Official Per-Person Rates at a Glance</h3>
          </header>

          <div class="lux-book-rates__grid">
            <div class="lux-book-rates__col">
              <h4>Kilimanjaro &amp; Mount Meru Climbs</h4>
              <ul class="lux-book-rates__list" role="list">
                ${MOUNTAIN_RATES.map(
                  (r) => `<li><span>${r.route}</span><strong>${r.rate}</strong></li>`,
                ).join('')}
              </ul>
            </div>

            <div class="lux-book-rates__col">
              <h4>Private Tanzania Wildlife Safaris</h4>
              <ul class="lux-book-rates__list" role="list">
                ${SAFARI_RATES.map(
                  (r) => `<li><span>${r.tier}</span><strong>${r.rate}</strong></li>`,
                ).join('')}
              </ul>
              <p class="lux-book-rates__note">
                Includes private 4×4 Land Cruiser, signing guide, meals, purified water, park fees,
                and lodge, tented camp, or luxury lodge accommodation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

/**
 * Attaches client-side validation, WhatsApp handoff, and direct Web3Forms email submission to #booking-form.
 */
export function initBookingRequest(root = document, win = window) {
  const form = root.querySelector('#booking-form');
  if (!form) return () => {};

  const errorSummary = form.querySelector('#booking-error-summary');
  const confirmation = form.querySelector('#booking-confirmation');
  const dateInput = form.querySelector('#booking-date');
  const emailBtn = form.querySelector('[data-booking-email-submit]');
  if (dateInput && !dateInput.min) {
    dateInput.min = new Date().toISOString().split('T')[0];
  }

  const validators = [
    {
      id: 'booking-name',
      errorId: 'booking-name-error',
      check: (value) => (value.trim() ? '' : 'Please enter your full name.'),
    },
    {
      id: 'booking-country',
      errorId: 'booking-country-error',
      check: (value) => (value.trim() ? '' : 'Please enter your country.'),
    },
    {
      id: 'booking-email',
      errorId: 'booking-email-error',
      check: (value) => {
        const trimmed = value.trim();
        if (!trimmed) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed))
          return 'Please enter a valid email address (for example, name@example.com).';
        return '';
      },
    },
    {
      id: 'booking-date',
      errorId: 'booking-date-error',
      check: (value) => (value ? '' : 'Please choose your travel date.'),
    },
    {
      id: 'booking-adults',
      errorId: 'booking-adults-error',
      check: (value) => {
        const num = Number(value);
        if (!Number.isInteger(num) || num < 1)
          return 'Please enter at least 1 adult traveller.';
        return '';
      },
    },
  ];

  function showFieldError(field, errorEl, message) {
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
      errorEl.hidden = false;
    } else {
      field.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
  }

  function validateForm() {
    let firstInvalid = null;
    const messages = [];

    for (const rule of validators) {
      const field = form.querySelector(`#${rule.id}`);
      const errorEl = form.querySelector(`#${rule.errorId}`);
      const error = rule.check(field.value);
      showFieldError(field, errorEl, error);
      if (error) {
        messages.push(error);
        if (!firstInvalid) firstInvalid = field;
      }
    }

    if (messages.length > 0) {
      errorSummary.textContent = `Please fix ${messages.length} required ${messages.length === 1 ? 'field' : 'fields'} highlighted below.`;
      errorSummary.hidden = false;
      confirmation.hidden = true;
      confirmation.textContent = '';
      firstInvalid.focus();
      return false;
    }

    errorSummary.hidden = true;
    errorSummary.textContent = '';
    return true;
  }

  function collectValues() {
    const data = new FormData(form);
    return {
      fullName: String(data.get('fullName') || '').trim(),
      country: String(data.get('country') || '').trim(),
      email: String(data.get('email') || '').trim(),
      safari: String(data.get('safari') || 'Not sure yet / custom trip'),
      travelDate: String(data.get('travelDate') || ''),
      adults: String(data.get('adults') || '1'),
      children: String(data.get('children') || '0'),
      deafOrHardOfHearing: String(data.get('deafOrHardOfHearing') || 'Yes'),
      signLanguage: String(data.get('signLanguage') || 'International Sign'),
      supportNeeds: data.getAll('supportNeeds').map((v) => String(v)),
      message: String(data.get('message') || '').trim(),
    };
  }

  const onInput = (event) => {
    const rule = validators.find((item) => item.id === event.target.id);
    if (!rule) return;
    const errorEl = form.querySelector(`#${rule.errorId}`);
    if (event.target.getAttribute('aria-invalid') === 'true') {
      showFieldError(event.target, errorEl, rule.check(event.target.value));
    }
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const values = collectValues();
    const whatsappText = formatBookingMessage(values);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;

    confirmation.textContent =
      'Thank you! WhatsApp is opening. Please press Send in WhatsApp to complete your request.';
    confirmation.hidden = false;
    win.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const onEmailSubmit = async () => {
    if (!validateForm() || !emailBtn) return;
    const values = collectValues();
    const bodyText = formatBookingMessage(values);
    emailBtn.disabled = true;
    emailBtn.textContent = 'Sending...';

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: 'Deaf Safaris Booking Request',
          name: values.fullName,
          email: values.email,
          replyto: values.email,
          subject: `[Booking Request] ${values.safari} — ${values.fullName}`,
          message: bodyText,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) {
        throw new Error(result.message || `HTTP ${response.status}`);
      }
      confirmation.textContent = `Booking request sent directly to Ernest (info.deafsafaris@gmail.com)! We will reply to ${values.email} shortly.`;
      confirmation.hidden = false;
    } catch {
      confirmation.textContent =
        'Could not send email automatically right now — please press "Send booking request" to send via WhatsApp.';
      confirmation.hidden = false;
    } finally {
      emailBtn.disabled = false;
      emailBtn.textContent = 'Email Request to Ernest';
    }
  };

  form.addEventListener('input', onInput);
  form.addEventListener('submit', onSubmit);
  emailBtn?.addEventListener('click', onEmailSubmit);

  return () => {
    form.removeEventListener('input', onInput);
    form.removeEventListener('submit', onSubmit);
    emailBtn?.removeEventListener('click', onEmailSubmit);
  };
}
