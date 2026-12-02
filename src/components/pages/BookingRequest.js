import { destinations } from '../../data/destinations.js';

const WHATSAPP_NUMBER = '255782828036';

const SIGN_LANGUAGES = [
  'ASL (American Sign Language)',
  'BSL (British Sign Language)',
  'Tanzanian SL (TSL)',
  'International Sign',
  'None / Written communication',
  'Other',
];

function formatBookingMessage(values) {
  const lines = [
    'Hello Deaf Safaris! I would like to request a safari booking:',
    `Full name: ${values.fullName}`,
    `Country: ${values.country}`,
    `Email: ${values.email}`,
    `Safari: ${values.safari}`,
    `Travel date: ${values.travelDate}`,
    `Adults: ${values.adults}`,
    `Children: ${values.children}`,
    `Deaf or hard of hearing in group: ${values.deafOrHardOfHearing}`,
    `Preferred sign language: ${values.signLanguage}`,
  ];
  if (values.message) {
    lines.push(`Message / special requests: ${values.message}`);
  }
  return lines.join('\n');
}

/**
 * Booking request section that validates fields visibly and opens WhatsApp
 * with a structured summary without storing or transmitting form data.
 */
export function BookingRequest() {
  const safariOptions = [
    ...destinations.map((place) => place.name),
    'Not sure yet / custom trip',
  ];

  return `
    <section class="booking-section" id="booking-request" aria-labelledby="booking-heading">
      <div class="container booking-section__inner">
        <div class="booking-section__intro">
          <p class="booking-section__script">Direct Booking</p>
          <h2 id="booking-heading" class="booking-section__title">Book Your Safari</h2>
          <p class="booking-section__subtitle">
            Share your trip details below. Pressing send opens WhatsApp with your request ready — nothing is stored on any server.
          </p>
          <ul class="booking-section__highlights" aria-label="Booking highlights" role="list">
            <li><span class="booking-check" aria-hidden="true">✓</span><span>Clear text-based confirmation — no phone calls needed</span></li>
            <li><span class="booking-check" aria-hidden="true">✓</span><span>Deaf-led planning in your preferred sign language</span></li>
            <li><span class="booking-check" aria-hidden="true">✓</span><span>No payment required to check availability</span></li>
          </ul>
        </div>

        <div class="booking-card">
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
                <div class="booking-field">
                  <label for="booking-safari">Which safari</label>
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
              <p class="booking-group__label"><span class="booking-group__num">03</span> Sign Language &amp; Notes</p>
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

                <div class="booking-field booking-field--wide">
                  <label for="booking-message">Message / special requests <span class="booking-optional">(optional)</span></label>
                  <textarea
                    id="booking-message"
                    name="message"
                    rows="3"
                    maxlength="1500"
                    placeholder="Share preferred pace, accommodation style, dietary needs, or questions..."
                  ></textarea>
                </div>
              </div>
            </div>

            <p id="booking-privacy" class="booking-form__privacy">
              Your details stay on this page until you press Send in WhatsApp. Nothing is saved or sent to any server.
            </p>

            <div class="booking-form__actions">
              <button
                class="button booking-form__submit"
                type="submit"
                data-track="booking_submit"
              >
                Send booking request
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
    </section>
  `;
}

/**
 * Attaches client-side validation and WhatsApp handoff to #booking-form.
 */
export function initBookingRequest(root = document, win = window) {
  const form = root.querySelector('#booking-form');
  if (!form) return () => {};

  const errorSummary = form.querySelector('#booking-error-summary');
  const confirmation = form.querySelector('#booking-confirmation');
  const dateInput = form.querySelector('#booking-date');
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

    const data = new FormData(form);
    const values = {
      fullName: String(data.get('fullName') || '').trim(),
      country: String(data.get('country') || '').trim(),
      email: String(data.get('email') || '').trim(),
      safari: String(data.get('safari') || 'Not sure yet / custom trip'),
      travelDate: String(data.get('travelDate') || ''),
      adults: String(data.get('adults') || '1'),
      children: String(data.get('children') || '0'),
      deafOrHardOfHearing: String(data.get('deafOrHardOfHearing') || 'Yes'),
      signLanguage: String(data.get('signLanguage') || 'International Sign'),
      message: String(data.get('message') || '').trim(),
    };

    const whatsappText = formatBookingMessage(values);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;

    confirmation.textContent =
      'Thank you! WhatsApp is opening. Please press Send in WhatsApp to complete your request.';
    confirmation.hidden = false;
    win.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  form.addEventListener('input', onInput);
  form.addEventListener('submit', onSubmit);

  return () => {
    form.removeEventListener('input', onInput);
    form.removeEventListener('submit', onSubmit);
  };
}
