const RECIPIENT_EMAIL = 'info.deafsafaris@gmail.com';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '01d3b84b-b493-4e3a-a138-80a8f2a61ff1';

function buildGmailComposeUrl(subject, body) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: RECIPIENT_EMAIL,
    su: subject || 'Tanzania Safari & Kilimanjaro Inquiry',
    body: body || '',
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function EmailModal() {
  return `
    <div
      class="lux-email-modal"
      id="email-ernest-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="email-ernest-title"
      hidden
    >
      <div class="lux-email-modal__backdrop" data-email-close></div>
      <div class="lux-email-modal__card">
        <button
          class="lux-email-modal__close"
          type="button"
          data-email-close
          aria-label="Close email dialog"
        >
          <span class="material-symbols-rounded" aria-hidden="true">close</span>
        </button>

        <header class="lux-email-modal__head">
          <span class="lux-email-modal__kicker">Direct Message · Arusha</span>
          <h2 id="email-ernest-title">Send an Email to Ernest</h2>
          <p class="lux-email-modal__to">
            To: <strong>${RECIPIENT_EMAIL}</strong>
            <button class="lux-email-modal__copy" type="button" data-email-copy>
              <span class="material-symbols-rounded" aria-hidden="true">content_copy</span>
              <span data-email-copy-label>Copy email</span>
            </button>
          </p>
        </header>

        <form class="lux-email-modal__form" data-email-form>
          <div class="lux-email-modal__row">
            <label class="lux-email-modal__field">
              <span>Your Name</span>
              <input
                type="text"
                name="name"
                required
                maxlength="100"
                autocomplete="name"
                placeholder="e.g. Sarah Johnson"
              />
            </label>
            <label class="lux-email-modal__field">
              <span>Your Email</span>
              <input
                type="email"
                name="email"
                required
                maxlength="120"
                autocomplete="email"
                placeholder="you@example.com"
              />
            </label>
          </div>

          <label class="lux-email-modal__field">
            <span>Subject</span>
            <input
              type="text"
              name="subject"
              required
              maxlength="140"
              value="Plan My Tanzania Safari"
              placeholder="Safari or Kilimanjaro inquiry"
            />
          </label>

          <label class="lux-email-modal__field">
            <span>Message for Ernest</span>
            <textarea
              name="message"
              rows="4"
              required
              maxlength="2000"
              placeholder="Tell Ernest about your preferred dates, group size, Kilimanjaro route or safari parks, and your sign language (ASL, BSL, TSL, International Sign)..."
            ></textarea>
          </label>

          <p class="lux-email-modal__status" data-email-status role="status" aria-live="polite" hidden></p>

          <div class="lux-email-modal__actions">
            <button class="lux-email-modal__submit" type="submit" data-email-submit>
              <span class="material-symbols-rounded" aria-hidden="true">send</span>
              <span data-email-submit-label>Send Email to Ernest</span>
            </button>
            <a
              class="lux-email-modal__gmail"
              href="${buildGmailComposeUrl('Plan My Tanzania Safari', '')}"
              target="_blank"
              rel="noopener noreferrer"
              data-email-gmail
            >
              <span class="material-symbols-rounded" aria-hidden="true">mail</span>
              <span>Open in Gmail</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function initEmailModal(doc = document) {
  const modal = doc.getElementById('email-ernest-modal');
  if (!modal) return () => {};

  const form = modal.querySelector('[data-email-form]');
  const statusEl = modal.querySelector('[data-email-status]');
  const submitBtn = modal.querySelector('[data-email-submit]');
  const submitLabel = modal.querySelector('[data-email-submit-label]');
  const gmailLink = modal.querySelector('[data-email-gmail]');
  const copyBtn = modal.querySelector('[data-email-copy]');
  const copyLabel = modal.querySelector('[data-email-copy-label]');
  const subjectInput = form.querySelector('input[name="subject"]');
  const nameInput = form.querySelector('input[name="name"]');
  const messageInput = form.querySelector('textarea[name="message"]');
  let lastTrigger = null;

  const updateGmailHref = () => {
    const subj = subjectInput.value.trim() || 'Plan My Tanzania Safari';
    const sender = nameInput.value.trim();
    const msg = messageInput.value.trim();
    const body = sender ? `${msg}\n\n— ${sender}` : msg;
    gmailLink.href = buildGmailComposeUrl(subj, body);
  };

  const openModal = (subjectFromLink = '', trigger = null) => {
    lastTrigger = trigger;
    if (subjectFromLink) {
      subjectInput.value = subjectFromLink;
    }
    statusEl.hidden = true;
    statusEl.textContent = '';
    statusEl.className = 'lux-email-modal__status';
    updateGmailHref();
    modal.hidden = false;
    doc.body.classList.add('lux-modal-open');
    nameInput.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    doc.body.classList.remove('lux-modal-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  const onDocumentClick = (event) => {
    const closeTarget = event.target.closest('[data-email-close]');
    if (closeTarget && modal.contains(closeTarget)) {
      closeModal();
      return;
    }

    const mailLink = event.target.closest('a[href^="mailto:"]');
    if (!mailLink) return;
    if (mailLink.hasAttribute('data-native-mailto')) return;

    const href = mailLink.getAttribute('href') || '';
    if (!href.toLowerCase().includes(RECIPIENT_EMAIL)) return;

    event.preventDefault();
    let parsedSubject = '';
    try {
      const queryIndex = href.indexOf('?');
      if (queryIndex !== -1) {
        const params = new URLSearchParams(href.slice(queryIndex + 1));
        parsedSubject = params.get('subject') || '';
      }
    } catch {
      parsedSubject = '';
    }
    openModal(parsedSubject, mailLink);
  };

  const onKeyDown = (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(RECIPIENT_EMAIL);
      copyLabel.textContent = 'Copied!';
    } catch {
      copyLabel.textContent = RECIPIENT_EMAIL;
    }
    window.setTimeout(() => {
      copyLabel.textContent = 'Copy email';
    }, 2200);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const subject = String(data.get('subject') || 'Plan My Tanzania Safari').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !email || !message) return;

    submitBtn.disabled = true;
    submitLabel.textContent = 'Sending...';
    statusEl.hidden = true;

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: 'Deaf Safaris Website',
          name,
          email,
          replyto: email,
          subject: `[Deaf Safaris Website] ${subject}`,
          message,
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) {
        throw new Error(result.message || `HTTP ${response.status}`);
      }

      statusEl.textContent = `Message sent directly to Ernest (${RECIPIENT_EMAIL})! We will reply to ${email} shortly.`;
      statusEl.className = 'lux-email-modal__status is-success';
      statusEl.hidden = false;
      form.reset();
      subjectInput.value = 'Plan My Tanzania Safari';
      updateGmailHref();
    } catch {
      const fallbackUrl = buildGmailComposeUrl(subject, `${message}\n\nFrom: ${name} (${email})`);
      gmailLink.href = fallbackUrl;
      statusEl.textContent =
        'Could not send automatically right now — click "Open in Gmail" below to send your pre-filled message straight to Ernest.';
      statusEl.className = 'lux-email-modal__status is-error';
      statusEl.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitLabel.textContent = 'Send Email to Ernest';
    }
  };

  doc.addEventListener('click', onDocumentClick);
  doc.addEventListener('keydown', onKeyDown);
  copyBtn.addEventListener('click', onCopy);
  form.addEventListener('input', updateGmailHref);
  form.addEventListener('submit', onSubmit);

  return () => {
    doc.removeEventListener('click', onDocumentClick);
    doc.removeEventListener('keydown', onKeyDown);
    copyBtn.removeEventListener('click', onCopy);
    form.removeEventListener('input', updateGmailHref);
    form.removeEventListener('submit', onSubmit);
  };
}
