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

const EXPEDITION_CARE = [
  {
    title: 'Mountain Health & Oxygen',
    copy: 'Wilderness First Responder–certified signing guides conduct twice-daily pulse and blood-oxygen (SpO₂) checks, carry bottled emergency oxygen and a full medical kit, and pace every route for steady acclimatization.',
  },
  {
    title: 'Arusha Gear & Clothing Rental',
    copy: 'No need to buy or pack sub-zero kit from abroad. We provide clean summit down parkas, −15 °C sleeping bags, trekking poles, gaiters, and waterproof shells — checked and fitted together at your Arusha briefing.',
  },
  {
    title: 'Hotels, Mountain Camps & Safari Lodges',
    copy: 'Unwind before and after your climb in hand-picked Arusha hotels. On the mountain we provide four-season alpine tents (or cosy A-frame huts on Marangu); on safari, choose classic lodges or luxury tented camps.',
  },
  {
    title: 'Private 4×4, Park Fees & Fresh Meals',
    copy: 'Every itinerary includes Kilimanjaro Airport (JRO) transfers, private pop-up roof 4×4 Land Cruisers, all TANAPA national park and Ngorongoro Crater fees, freshly cooked hot meals, and purified drinking water.',
  },
];

const MOUNTAIN_RATES = [
  { route: 'Lemosho Route · 8 Days / 7 Nights', rate: '$2,380' },
  { route: 'Machame Route · 7 Days / 6 Nights', rate: '$2,250' },
  { route: 'Rongai Route · 7 Days / 6 Nights', rate: '$2,000' },
  { route: 'Marangu Route · 6 Days / 5 Nights', rate: '$1,850' },
  { route: 'Mount Meru, Arusha N.P. · 4 Days / 3 Nights', rate: '$1,000' },
];

const SAFARI_RATES = [
  { tier: '5-Day / 4-Night Safari · Solo Traveller', rate: '$2,300' },
  { tier: '5-Day / 4-Night Safari · Group of 4', rate: '$1,650' },
  { tier: '5-Day / 4-Night Safari · Group of 6', rate: '$1,550' },
  { tier: '3-Day / 2-Night Safari · Solo Traveller', rate: '$1,300' },
  { tier: '3-Day / 2-Night Safari · Group of 4', rate: '$860' },
  { tier: '3-Day / 2-Night Safari · Group of 6', rate: '$600' },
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
 * Editorial hospitality booking page with architectural whitespace, bespoke form typography,
 * full Kilimanjaro & Safari care ledger, and transparent per-person tariff sheet.
 */
export function BookingRequest() {
  const safariOptions = [
    ...FEATURED_PACKAGES,
    ...destinations.map((place) => place.name),
    'Not sure yet / custom trip',
  ];

  return `
    <section class="booking-section ed-book" id="booking-request" aria-labelledby="booking-heading">
      <div class="lux-container">
        <header class="ed-book__mast">
          <p class="ed-book__kicker">Arusha Concierge · Tanzania</p>
          <h2 id="booking-heading" class="ed-book__title">Begin Your Journey</h2>
          <p class="ed-book__intro">
            Share your dates, preferred route, or questions below. Ernest’s Arusha team replies
            personally in written English or sign language video — never a phone call, and no
            deposit required to check availability.
          </p>
        </header>

        <div class="ed-book__layout">
          <div class="ed-book__form-col">
            <form id="booking-form" class="ed-form" novalidate aria-describedby="booking-privacy">
              <div class="booking-form__alert" id="booking-error-summary" role="alert" hidden></div>

              <div class="ed-form__section">
                <p class="ed-form__legend">Guest Details</p>
                <div class="ed-form__grid">
                  <div class="ed-field">
                    <label for="booking-name">Full name <span aria-hidden="true">*</span></label>
                    <input
                      id="booking-name"
                      name="fullName"
                      type="text"
                      required
                      autocomplete="name"
                      maxlength="120"
                      placeholder="Amina Hassan"
                      aria-describedby="booking-name-error"
                    />
                    <p class="booking-field__error" id="booking-name-error" hidden></p>
                  </div>

                  <div class="ed-field">
                    <label for="booking-country">Country <span aria-hidden="true">*</span></label>
                    <input
                      id="booking-country"
                      name="country"
                      type="text"
                      required
                      autocomplete="country-name"
                      maxlength="100"
                      placeholder="United Kingdom, USA, Tanzania"
                      aria-describedby="booking-country-error"
                    />
                    <p class="booking-field__error" id="booking-country-error" hidden></p>
                  </div>

                  <div class="ed-field ed-field--full">
                    <label for="booking-email">Email address <span aria-hidden="true">*</span></label>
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

              <div class="ed-form__section">
                <p class="ed-form__legend">Itinerary &amp; Dates</p>
                <div class="ed-form__grid">
                  <div class="ed-field ed-field--full">
                    <label for="booking-safari">Safari or Kilimanjaro route</label>
                    <select id="booking-safari" name="safari">
                      ${safariOptions.map((option) => `<option value="${option}">${option}</option>`).join('')}
                    </select>
                  </div>

                  <div class="ed-field">
                    <label for="booking-date">Preferred start date <span aria-hidden="true">*</span></label>
                    <input
                      id="booking-date"
                      name="travelDate"
                      type="date"
                      required
                      aria-describedby="booking-date-error"
                    />
                    <p class="booking-field__error" id="booking-date-error" hidden></p>
                  </div>

                  <div class="ed-field ed-field--pair">
                    <div>
                      <label for="booking-adults">Adults <span aria-hidden="true">*</span></label>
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
                    <div>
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
              </div>

              <div class="ed-form__section">
                <p class="ed-form__legend">Communication &amp; Trip Support</p>
                <div class="ed-form__grid">
                  <fieldset class="ed-fieldset ed-field--full">
                    <legend>Is anyone in your party Deaf or hard of hearing?</legend>
                    <div class="ed-radio-row">
                      <label class="ed-radio">
                        <input type="radio" name="deafOrHardOfHearing" value="Yes" checked />
                        <span>Yes</span>
                      </label>
                      <label class="ed-radio">
                        <input type="radio" name="deafOrHardOfHearing" value="No" />
                        <span>No</span>
                      </label>
                    </div>
                  </fieldset>

                  <div class="ed-field ed-field--full">
                    <label for="booking-sign-language">Preferred sign language</label>
                    <select id="booking-sign-language" name="signLanguage">
                      ${SIGN_LANGUAGES.map((lang) => `<option value="${lang}">${lang}</option>`).join('')}
                    </select>
                  </div>

                  <fieldset class="ed-fieldset ed-field--full">
                    <legend>Additional support to arrange in Arusha</legend>
                    <div class="ed-checks">
                      <label class="ed-check">
                        <input type="checkbox" name="supportNeeds" value="Kilimanjaro gear & cold-weather clothing rental" />
                        <span>Cold-weather clothing &amp; mountain gear rental</span>
                      </label>
                      <label class="ed-check">
                        <input type="checkbox" name="supportNeeds" value="Arusha hotel before & after trip" />
                        <span>Arusha hotel before &amp; after trek</span>
                      </label>
                      <label class="ed-check">
                        <input type="checkbox" name="supportNeeds" value="Kilimanjaro Airport (JRO) pickup" />
                        <span>Kilimanjaro Airport (JRO) pickup</span>
                      </label>
                      <label class="ed-check">
                        <input type="checkbox" name="supportNeeds" value="Luxury lodges / tented camps upgrade" />
                        <span>Luxury lodges or tented camps</span>
                      </label>
                    </div>
                  </fieldset>

                  <div class="ed-field ed-field--full">
                    <label for="booking-message">Notes or questions <em>(optional)</em></label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows="3"
                      maxlength="1500"
                      placeholder="Dietary preferences, pace, photography interests, or questions about altitude checks and gear..."
                    ></textarea>
                  </div>
                </div>
              </div>

              <p id="booking-privacy" class="ed-form__note">
                Pressing submit opens WhatsApp with your structured inquiry ready, or choose Email
                to send straight to Ernest’s inbox.
              </p>

              <div class="ed-form__actions">
                <button
                  class="ed-btn-primary"
                  type="submit"
                  data-track="booking_submit"
                >
                  Send booking request
                </button>
                <button
                  class="ed-btn-link"
                  type="button"
                  data-booking-email-submit
                >
                  Or email directly to Ernest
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

          <aside class="ed-book__aside">
            <figure class="ed-book__plate">
              <img
                src="${teamKiliPhoto}"
                alt="Deaf Safaris climbers and guides celebrating together on Mount Kilimanjaro."
                width="720"
                height="900"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Mount Kilimanjaro · Guided directly in ASL, BSL, TSL &amp; International Sign</figcaption>
            </figure>

            <div class="ed-book__desk">
              <p class="ed-book__desk-label">Direct Arusha Desk</p>
              <p class="ed-book__desk-copy">
                Operated directly from Kaloleni, Arusha — never outsourced to third-party brokers.
              </p>
              <dl class="ed-book__contact-list">
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener noreferrer">+255 693 442 933</a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href="mailto:info.deafsafaris@gmail.com?subject=Booking%20Inquiry">info.deafsafaris@gmail.com</a>
                  </dd>
                </div>
                <div>
                  <dt>Response</dt>
                  <dd>Same day via text or sign video</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>

      <div class="ed-care">
        <div class="lux-container ed-care__grid">
          <div class="ed-care__lead">
            <p class="ed-book__kicker">On the Mountain &amp; In the Bush</p>
            <h3>Every Detail,<br />Thoughtfully Looked After</h3>
            <p>
              Whether you are stepping onto the slopes of Kilimanjaro for the first time or crossing
              the Serengeti plains, our Arusha team supports your health, equipment, lodging, and
              communication from touchdown to farewell.
            </p>
          </div>

          <div class="ed-care__list">
            ${EXPEDITION_CARE.map(
              (item) => `
              <article class="ed-care__row">
                <h4>${item.title}</h4>
                <p>${item.copy}</p>
              </article>
            `,
            ).join('')}
          </div>
        </div>
      </div>

      <div class="ed-tariff">
        <div class="lux-container">
          <header class="ed-tariff__head">
            <p class="ed-book__kicker">Transparent Local Pricing</p>
            <h3>Per-Person Expedition Tariff</h3>
            <p>All rates are per person in USD and include private 4×4 transport, signing guides, park fees, freshly cooked meals, purified water, and accommodation.</p>
          </header>

          <div class="ed-tariff__cols">
            <div class="ed-tariff__col">
              <h4>Kilimanjaro &amp; Mount Meru</h4>
              <ul class="ed-tariff__list" role="list">
                ${MOUNTAIN_RATES.map(
                  (r) => `<li><span>${r.route}</span><strong>${r.rate}</strong></li>`,
                ).join('')}
              </ul>
            </div>

            <div class="ed-tariff__col">
              <h4>Private Tanzania Safaris</h4>
              <ul class="ed-tariff__list" role="list">
                ${SAFARI_RATES.map(
                  (r) => `<li><span>${r.tier}</span><strong>${r.rate}</strong></li>`,
                ).join('')}
              </ul>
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
      emailBtn.textContent = 'Or email directly to Ernest';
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
