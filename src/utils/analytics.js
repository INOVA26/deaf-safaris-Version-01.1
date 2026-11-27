/**
 * Sends a GA4 event when gtag is loaded.
 */
export function trackEvent(eventName, params = {}, win = window) {
  if (typeof win.gtag === 'function') {
    win.gtag('event', eventName, params);
  }
}

/**
 * Listens for clicks on any WhatsApp link and sends a GA4 "whatsapp_click" event.
 */
export function initAnalytics(doc = document, win = window) {
  const onClick = (event) => {
    const link = event.target.closest(
      'a[href*="wa.me/"], a[href*="whatsapp.com"], [data-track="whatsapp_click"]',
    );
    if (!link) return;
    trackEvent(
      'whatsapp_click',
      {
        link_url: link.href || '',
        source: link.dataset.track || 'whatsapp_link',
      },
      win,
    );
  };
  doc.addEventListener('click', onClick);
  return () => doc.removeEventListener('click', onClick);
}
