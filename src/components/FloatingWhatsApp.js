const WHATSAPP_NUMBER = '255782828036';
const DEFAULT_MESSAGE =
  "Hello Deaf Safaris! I visited your website and I'm interested in a safari.";

const whatsappIcon = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.94 9.94 0 0 0-8.5 15.08L2 22l5.08-1.48A9.96 9.96 0 1 0 12.04 2Zm5.8 14.07c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.59.83 2.02.9 2.17.08.15.13.32.03.52-.1.2-.15.32-.3.5-.14.17-.31.38-.44.51-.15.14-.3.3-.13.6.17.29.76 1.26 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.3.14.47.12.64-.08.18-.2.74-.86.94-1.16.2-.29.39-.24.66-.14.27.1 1.72.81 2.01.96.3.15.49.22.56.34.08.12.08.7-.16 1.38Z"/></svg>`;

/**
 * Floating WhatsApp action fixed at the bottom-right across all pages.
 */
export function FloatingWhatsApp() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;
  return `
    <a
      class="floating-whatsapp"
      href="${href}"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      data-track="whatsapp_click"
    >
      <span class="floating-whatsapp__icon">${whatsappIcon}</span>
      <span class="floating-whatsapp__label">Chat with us</span>
    </a>
  `;
}
