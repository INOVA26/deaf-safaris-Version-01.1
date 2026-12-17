import safariKilimanjaroPhoto from '../../assets/images/hero-tanzania-safari.jpg';
import heroKiliSunrise from '../../assets/images/hero/hero-kili-sunrise.jpg';
import heroRealKiliTeam from '../../assets/images/hero/hero-real-kili-team.jpg';
import heroRealSafariSigning from '../../assets/images/hero/hero-real-safari-signing.jpg';

function field(name, label, options, placeholder = '') {
  const translationKey = {
    destination: 'planner.destination',
    season: 'planner.season',
    'sign-language': 'planner.sign',
    travellers: 'planner.travellers',
  }[name];
  return `<div class="hero__field"><div>
    <label id="hero-${name}-label" for="hero-${name}" data-i18n="${translationKey}">${label}</label>
    <select id="hero-${name}" name="${name}" aria-labelledby="hero-${name}-label">${placeholder ? `<option value="" selected>${placeholder}</option>` : ''}${options.map(([value, text, selected]) => `<option value="${value}" ${selected ? 'selected' : ''}>${text}</option>`).join('')}</select>
  </div></div>`;
}

export function Hero() {
  return `
    <section id="home" class="hero is-entered" aria-labelledby="hero-heading" data-backdrop-motion="paused" data-hero-slideshow="true">
      <div class="hero__stage">
        <div class="hero__backdrop">
          <img class="hero__background is-active" data-hero-photo src="${heroKiliSunrise}" alt="Climbers ascending snow-capped Mount Kilimanjaro under a golden-hour coral sunrise." width="638" height="441" fetchpriority="high" />
          <img class="hero__background hero__background--mountain" data-hero-photo src="${heroRealKiliTeam}" alt="Deaf Safaris climbers celebrating above the clouds on Mount Kilimanjaro holding the Deaf Safaris Tanzania banner." width="1024" height="768" aria-hidden="true" loading="lazy" decoding="async" />
          <img class="hero__background hero__background--safari" data-hero-photo src="${heroRealSafariSigning}" alt="A Deaf Safaris guide and travellers sharing stories in sign language over coffee overlooking the Tanzanian savannah." width="1280" height="719" aria-hidden="true" loading="lazy" decoding="async" />
        </div>
        <div class="hero__shade" aria-hidden="true"></div>
        <div class="hero__grain" aria-hidden="true"></div>
        <div class="container hero__body">
          <div class="hero__intro">
            <p class="hero__script-kicker">Tanzania Beyond Words</p>
            <h1 id="hero-heading" class="hero__slide-text"><span data-hero-copy="0" class="is-active">DEAF SAFARIS<br />TANZANIA</span><span data-hero-copy="1" aria-hidden="true">DEAF SAFARIS<br />TANZANIA</span><span data-hero-copy="2" aria-hidden="true">DEAF SAFARIS<br />TANZANIA</span></h1>
            <p class="hero__subtitle hero__slide-text sr-only"><span data-hero-copy="0" class="is-active">Wildlife, Culture &amp; Mountain Adventure</span><span data-hero-copy="1" aria-hidden="true">Above the Clouds, Beyond Limits</span><span data-hero-copy="2" aria-hidden="true">Azure Plains and Golden Horizons</span></p>
            <p class="hero__description hero__slide-text"><span data-hero-copy="0" class="is-active">Deaf-led <strong>Mount Kilimanjaro climbs &amp; private Tanzania safaris</strong> — guided directly in ASL, BSL, TSL, and International Sign from Arusha to Uhuru Peak.</span><span data-hero-copy="1" aria-hidden="true">Climb Africa’s highest summit with <strong>WFR-certified signing guides &amp; oxygen on every trek</strong> — Lemosho, Machame, Marangu, Rongai, and Shira routes built at your pace.</span><span data-hero-copy="2" aria-hidden="true">Explore <strong>Serengeti, Ngorongoro, Tarangire &amp; Manyara</strong> through rich visual storytelling with our local Tanzanian Deaf-led safari team.</span></p>
            <div class="hero__actions">
              <a class="hero__btn hero__btn--primary" href="#place-kilimanjaro" data-track="hero_book_kilimanjaro">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 19 6.5-12 4.5 7 2.5-3.5L21 19H3Z"/></svg>
                <span>Book Kilimanjaro Climb</span>
              </a>
              <a class="hero__btn hero__btn--glass" href="#traveller-destinations" data-track="hero_explore_safaris">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z"/></svg>
                <span>Explore Tanzania Safaris</span>
              </a>
            </div>
          </div>
        </div>
        <div class="hero__rail" aria-label="Hero slides">
          <span class="hero__rail-dot is-active" data-hero-dot="0" role="presentation"></span>
          <span class="hero__rail-dot" data-hero-dot="1" role="presentation"></span>
          <span class="hero__rail-dot" data-hero-dot="2" role="presentation"></span>
        </div>
      </div>
    </section>
  `;
}

export function SafariPlanner() {
  return `
    <section id="safari-planner" class="hero-planner-section" aria-labelledby="planner-section-heading">
      <img class="hero-planner-section__bg" src="${safariKilimanjaroPhoto}" alt="" width="1344" height="768" loading="lazy" aria-hidden="true" />
      <div class="hero-planner-section__shade" aria-hidden="true"></div>
      <div class="container hero-planner-section__inner">
        <header class="hero-planner-section__head">
          <p class="hero-planner-section__script">Start Your Journey</p>
          <h2 id="planner-section-heading">Plan Your Custom Safari</h2>
          <p>Choose your destination, preferred season, and group size — we’ll tailor every detail around your sign language and pace.</p>
        </header>
        <form id="hero-planner" class="hero__planner" aria-label="Plan your safari" aria-describedby="hero-planner-note">
          <div class="hero__planner-row">
          ${field(
            'destination',
            'Where to?',
            [
              'Serengeti',
              'Ngorongoro',
              'Kilimanjaro',
              'Tarangire',
              'Arusha National Park',
              'Chemka Hot Springs',
              'Arusha Cultural Heritage Centre',
              'Help me choose',
            ].map((v) => [v, v]),
            'Choose a destination',
          )}
          ${field(
            'season',
            'Dates &amp; season',
            [
              'Flexible dates',
              'January – March',
              'April – June',
              'July – October',
              'November – December',
            ].map((v) => [v, v]),
            'Choose your dates',
          )}
          ${field('travellers', 'Travellers', [
            ['1', '1 traveller'],
            ['2', '2 travellers', true],
            ['3-5', '3–5 travellers'],
            ['6+', '6+ travellers'],
          ])}
          <button class="button hero__planner-cta" type="submit"><span>Start planning</span></button>
          </div>
          <details class="hero__preferences" hidden><summary>Sign-language preferences</summary>
          ${field(
            'sign-language',
            'Sign preference',
            [
              ['Discuss with our team', 'Discuss with our team'],
              ['ASL', 'American Sign Language (ASL)'],
              ['BSL', 'British Sign Language (BSL)'],
              ['International Sign', 'International Sign'],
              ['Tanzanian Sign Language', 'Tanzanian Sign Language'],
            ],
            'ASL, BSL, International…',
          )}
          </details>
        </form>
        <p class="hero__planner-note sr-only" id="hero-planner-note" data-i18n="planner.note">Explore safari ideas, then create a personal brief. Draft itineraries; dates and sign-language support to be confirmed.</p>
      </div>
    </section>
  `;
}

export function initHeroPlanner(onSearch) {
  let previousSummary = '';
  const form = document.querySelector('#hero-planner');
  function submit(event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const answers = new FormData(form);
    if (onSearch && event.type === 'submit') {
      onSearch(answers);
      return;
    }
    const preferences = document.querySelector('#preferences');
    const summary = `Destination: ${answers.get('destination') || 'Help me choose'}\nSign preference: ${answers.get('sign-language') || 'Discuss with our team'}\nGroup size: ${answers.get('travellers')}\n`;
    const existing =
      previousSummary && preferences.value.startsWith(previousSummary)
        ? preferences.value.slice(previousSummary.length).replace(/^\n/, '')
        : preferences.value;
    if (summary.length + existing.length + 1 > preferences.maxLength) {
      document.querySelector('#brief-status').textContent =
        'Your notes are full. Shorten them before adding your safari preferences.';
      document.querySelector('#enquiry-form').hidden = false;
      document.querySelector('#brief-result').hidden = true;
      preferences.focus();
      return;
    }
    preferences.value = `${summary}\n${existing}`;
    previousSummary = summary;
    document.querySelector('#travel-window').value =
      answers.get('season') || 'Flexible dates';
    const travellers = answers.get('travellers');
    document.querySelector('#travellers').value = /^\d+$/.test(travellers)
      ? travellers
      : '';
    document.querySelector('#enquiry-form').hidden = false;
    document.querySelector('#brief-result').hidden = true;
    document.querySelector('#brief-status').textContent =
      'Your starting preferences have been added. Complete your personal brief below.';
    document.querySelector('#enquiries').scrollIntoView();
    preferences.focus({ preventScroll: true });
  }
  form.addEventListener('submit', submit);
  // Results reuse the same notes-preserving brief flow after a journey is chosen.
  form.addEventListener('planner:choose', submit);
  return () => {
    form.removeEventListener('submit', submit);
    form.removeEventListener('planner:choose', submit);
  };
}
