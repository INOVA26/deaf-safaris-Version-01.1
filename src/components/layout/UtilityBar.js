import { currencyReference, initCurrencySelector } from '../../utils/currencyPrice.js';
import { initDropdownSearch } from '../../utils/dropdownSearch.js';
import { applyLanguage } from '../../utils/i18n.js';

const languages = [
  ['en-US', '🇺🇸', 'English', 'United States'],
  ['de', '🇩🇪', 'Deutsch', 'Germany', 'German'],
  ['pl', '🇵🇱', 'Polski', 'Poland', 'Polish'],
  ['ko', '🇰🇷', '한국어', 'South Korea', 'Korean'],
  ['nl', '🇳🇱', 'Nederlands', 'Netherlands', 'Dutch'],
];
const currencies = [
  ['USD', '🇺🇸', 'USD', 'US dollar'],
  ['EUR', '🇪🇺', 'EUR', 'Euro'],
  ['PLN', '🇵🇱', 'PLN', 'Polish złoty'],
  ['KRW', '🇰🇷', 'KRW', 'South Korean won'],
];
function flagMarkup(value, symbol) {
  return symbol
    ? `<span class="utility-bar__flag utility-bar__flag--${value}" aria-hidden="true"></span>`
    : `<span class="utility-bar__flag utility-bar__flag--remote" style="background-image: url('https://flagcdn.com/w40/${value.toLowerCase()}.png')" aria-hidden="true"></span>`;
}

function preferenceMenu(kind, title, choices, note) {
  return `
    <button class="utility-bar__picker" type="button" popovertarget="utility-${kind}" aria-haspopup="dialog" aria-expanded="false" aria-label="${title}: ${choices[0][2]}">
      <span data-preference-label="${kind}">${flagMarkup(choices[0][0], choices[0][1])} ${choices[0][2]}</span>
      <span class="utility-bar__chevron" aria-hidden="true"></span>
    </button>
    <div class="utility-bar__popover utility-bar__menu utility-bar__menu--${kind}" id="utility-${kind}" popover role="dialog" aria-labelledby="utility-${kind}-heading" aria-describedby="utility-${kind}-note">
      <div class="utility-bar__menu-heading">
        <h2 id="utility-${kind}-heading">${title}</h2>
        <button type="button" class="utility-bar__close" popovertarget="utility-${kind}" popovertargetaction="hide" aria-label="Close ${kind} options">×</button>
      </div>
      <div class="utility-bar__search">
        <label class="sr-only" for="utility-${kind}-search">Search ${kind === 'language' ? 'language or country' : 'currency'}</label>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
        <input id="utility-${kind}-search" type="search" placeholder="Search ${kind === 'language' ? 'language or country' : 'currency'}..." autocomplete="off" spellcheck="false" data-dropdown-search aria-controls="utility-${kind}-choices" />
      </div>
      <fieldset class="utility-bar__choices">
        <legend class="sr-only">${title}</legend>
        <div class="utility-bar__options" id="utility-${kind}-choices">
        ${choices
          .map(
            ([value, symbol, name, country, alias = ''], index) => `
          <div class="utility-bar__choice" data-search-text="${value} ${name} ${country} ${alias}">
            <input id="utility-${kind}-${value}" type="radio" name="utility-${kind}" value="${value}" ${index === 0 ? 'checked' : ''} />
            <label for="utility-${kind}-${value}">
              ${flagMarkup(value, symbol)}
              <span class="utility-bar__option-text"><strong>${name}</strong><small>${country}</small></span>
              <span class="utility-bar__check" aria-hidden="true">✓</span>
            </label>
          </div>`,
          )
          .join('')}
        </div>
      </fieldset>
      <p class="utility-bar__empty" data-dropdown-empty role="status" hidden>No matches. Try another search.</p>
      <p class="utility-bar__menu-note" id="utility-${kind}-note">${note}</p>
    </div>`;
}

export function UtilityBar() {
  return `
    <div class="utility-bar" aria-label="Language and contact information">
      <div class="utility-bar__inner">
        <div class="utility-bar__socials" aria-label="Social links">
          <button class="utility-bar__social-icon" type="button" popovertarget="social-contact-info" aria-label="Deaf Safaris on X">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </button>
          <button class="utility-bar__social-icon" type="button" popovertarget="social-contact-info" aria-label="Deaf Safaris on Instagram">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
          </button>
          <button class="utility-bar__social-icon" type="button" popovertarget="social-contact-info" aria-label="Deaf Safaris on Facebook">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z"/></svg>
          </button>
          <a class="utility-bar__social-icon" href="https://wa.me/255693442933" target="_blank" rel="noopener noreferrer" aria-label="Message Deaf Safaris on WhatsApp">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.49 15.02L2 22l5.12-1.51A9.92 9.92 0 1 0 12.04 2m0 18.14a8.18 8.18 0 0 1-4.18-1.15l-.3-.18-3.04.89.91-2.96-.2-.31a8.18 8.18 0 1 1 6.81 3.71m4.49-6.13c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.63.8-.78.97-.14.17-.29.19-.53.06a6.68 6.68 0 0 1-1.97-1.22 7.45 7.45 0 0 1-1.37-1.71c-.14-.24-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.13.16 1.73 2.65 4.2 3.71.59.25 1.05.4 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.46-.6 1.67-1.17.21-.58.21-1.07.14-1.17-.06-.1-.23-.17-.47-.29"/></svg>
          </a>
        </div>
        <div class="utility-bar__contacts">
          <a href="tel:+255693442933">+255 693 442 933</a>
          <span class="utility-bar__divider" aria-hidden="true"></span>
          <a href="mailto:info.deafsafaris@gmail.com">info.deafsafaris@gmail.com</a>
          <span class="utility-bar__divider utility-bar__divider--badge" aria-hidden="true"></span>
          <span class="utility-bar__trust-badge">Travelers’ Choice</span>
        </div>
        <div class="utility-bar__preferences">
          ${preferenceMenu('language', 'Language preference', languages, 'English is currently available. Other website translations are coming soon.')}
          ${preferenceMenu('currency', 'Display currency', currencies, `Updates the card price using ECB reference rates from ${currencyReference.label}. Converted prices are approximate.`)}
        </div>
        <div class="utility-bar__region">
          <span>Arusha, Tanzania</span>
          <button class="utility-bar__social" type="button" popovertarget="social-contact-info">Social media <span class="utility-bar__chevron" aria-hidden="true"></span></button>
        </div>
      </div>
      <div class="utility-bar__popover" id="social-contact-info" popover aria-labelledby="social-contact-heading">
        <h2 id="social-contact-heading">Follow Deaf Safaris</h2>
        <p>Our social-media links are coming soon.</p>
        <button class="button button--quiet" type="button" popovertarget="social-contact-info" popovertargetaction="hide">Close</button>
      </div>
    </div>
  `;
}

export function initUtilityBar(root = document.querySelector('.utility-bar')) {
  const disposeCurrency = initCurrencySelector(root);
  const searchDisposers = [];
  const events = new AbortController();
  const listen = (target, type, handler) =>
    target.addEventListener(type, handler, { signal: events.signal });
  for (const [kind, choices] of [
    ['language', languages],
    ['currency', currencies],
  ]) {
    const menu = root.querySelector(`#utility-${kind}`);
    const trigger = root.querySelector(
      `.utility-bar__picker[popovertarget="utility-${kind}"]`,
    );
    const label = trigger.querySelector('[data-preference-label]');
    const title = menu.querySelector('h2').textContent;
    const search = initDropdownSearch(menu);
    searchDisposers.push(search.dispose);
    listen(menu, 'toggle', () => {
      const open = menu.matches(':popover-open');
      trigger.setAttribute('aria-expanded', String(open));
      if (!open) return;
      const rect = trigger.getBoundingClientRect();
      menu.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - menu.offsetWidth - 8))}px`;
      menu.style.top = `${rect.bottom + 8}px`;
      menu.style.maxHeight = `${Math.max(0, window.innerHeight - rect.bottom - 24)}px`;
      search.reset();
      menu.querySelector('[data-dropdown-search]').focus({ preventScroll: true });
    });
    listen(menu, 'change', (event) => {
      if (kind === 'currency' || event.target.name !== `utility-${kind}`) return;
      const choice = choices.find(([value]) => value === event.target.value);
      if (!choice) return;
      label.textContent = `${choice[1]} ${choice[2]}`;
      label.innerHTML = `${flagMarkup(choice[0], choice[1])} ${choice[2]}`;
      trigger.setAttribute('aria-label', `${title}: ${choice[2]}`);
      if (kind === 'language') {
        applyLanguage(choice[0]);
        try {
          window.localStorage.setItem('deaf-safaris-language', choice[0]);
        } catch {
          // Translation still applies when browser storage is unavailable.
        }
      }
    });
  }
  try {
    applyLanguage(window.localStorage.getItem('deaf-safaris-language') || 'en-US');
  } catch {
    applyLanguage('en-US');
  }
  listen(window, 'resize', () => {
    root.querySelectorAll('[popover]').forEach((menu) => {
      if (menu.matches(':popover-open')) menu.hidePopover();
    });
  });
  return () => {
    events.abort();
    disposeCurrency();
    searchDisposers.forEach((dispose) => dispose());
  };
}
