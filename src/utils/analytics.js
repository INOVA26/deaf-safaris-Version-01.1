/**
 * Sends a GA4 event when gtag is loaded.
 */
export function trackEvent(eventName, params = {}, win = window) {
  if (typeof win.gtag === 'function') {
    win.gtag('event', eventName, params);
  }
}

/**
 * Registers delegated listeners on document for WhatsApp, email, phone, and
 * booking form tracking across all current and future elements.
 */
export function initAnalytics(doc = document, win = window) {
  const onClick = (event) => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';

    if (href.includes('wa.me') || href.includes('api.whatsapp.com')) {
      trackEvent('whatsapp_click', { link_url: link.href }, win);
    } else if (href.startsWith('mailto:')) {
      trackEvent('email_click', { link_url: href }, win);
    } else if (href.startsWith('tel:')) {
      trackEvent('phone_click', { link_url: href }, win);
    }
  };

  const onSubmit = (event) => {
    const form = event.target;
    if (
      !form ||
      !form.matches('#booking-form, #enquiry-form') ||
      form.querySelector('[aria-invalid="true"]')
    ) {
      return;
    }
    trackEvent('booking_submit', { form_id: form.id }, win);
  };

  doc.addEventListener('click', onClick);
  doc.addEventListener('submit', onSubmit);
  return () => {
    doc.removeEventListener('click', onClick);
    doc.removeEventListener('submit', onSubmit);
  };
}
