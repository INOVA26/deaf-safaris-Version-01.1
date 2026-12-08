import safariKilimanjaroPhoto from '../../assets/images/hero-tanzania-safari.jpg';
import mountainPhoto from '../../assets/images/figma/hero-climbers.png';
import plainsPhoto from '../../assets/images/destinations/serengeti-2.jpg';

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
    <section id="home" class="hero" aria-labelledby="hero-heading" data-backdrop-motion="paused" data-hero-slideshow="true">
      <div class="hero__stage">
        <div class="hero__backdrop">
          <img class="hero__background is-active" data-hero-photo src="${safariKilimanjaroPhoto}" alt="African elephants and giraffes crossing the golden Serengeti plains with snow-capped Mount Kilimanjaro behind them." width="1344" height="768" fetchpriority="high" />
          <img class="hero__background hero__background--mountain" data-hero-photo src="${mountainPhoto}" alt="Kilimanjaro's snowy summit above the clouds." width="1280" height="853" aria-hidden="true" loading="lazy" decoding="async" />
          <img class="hero__background" data-hero-photo src="${plainsPhoto}" alt="An acacia tree on the golden Serengeti plains." width="1280" height="853" aria-hidden="true" loading="lazy" decoding="async" />
        </div>
        <div class="hero__shade" aria-hidden="true"></div>
        <div class="hero__grain" aria-hidden="true"></div>
        <div class="container hero__body">
          <div class="hero__intro">
            <div class="hero__chapter-rule" aria-hidden="true">
              <span class="hero__chapter-line"></span>
              <span class="hero__chapter-text" data-hero-chapter-label>01 · SAFARI</span>
              <span class="hero__chapter-line"></span>
            </div>
            <p class="hero__script-kicker">Tanzania Beyond Words</p>
            <h1 id="hero-heading" class="hero__slide-text"><span data-hero-copy="0" class="is-active">DEAF SAFARIS<br />TANZANIA</span><span data-hero-copy="1" aria-hidden="true">KILIMANJARO<br />A DIFFERENT PERSPECTIVE</span><span data-hero-copy="2" aria-hidden="true">SERENGETI<br />ROOM TO DISCOVER</span></h1>
            <p class="hero__subtitle hero__slide-text"><span data-hero-copy="0" class="is-active">Wildlife, Culture &amp; Mountain Adventure</span><span data-hero-copy="1" aria-hidden="true">Above the Clouds, Beyond Limits</span><span data-hero-copy="2" aria-hidden="true">Azure Plains and Golden Horizons</span></p>
            <p class="hero__description hero__slide-text"><span data-hero-copy="0" class="is-active">A Deaf-led Tanzania outfitter crafting <strong>barrier-free wildlife safaris &amp; Kilimanjaro climbs</strong>, guided in your preferred sign language for deeply visual, unforgettable journeys.</span><span data-hero-copy="1" aria-hidden="true">Climb Africa’s highest peak with <strong>sign-language guided support at every step</strong>, with tailored routes, steady pacing, and visual briefings built to guide you safely above the clouds.</span><span data-hero-copy="2" aria-hidden="true">Experience <strong>wide-open savannahs through visual storytelling</strong>, with expert Deaf and signing guides sharing wildlife behavior, tracking, and quiet moments across Tanzania.</span></p>
            <div class="hero__actions">
              <a class="hero__action hero__action--glass-noise" href="#safari-planner" data-track="hero_plan_journey">Plan My Journey</a>
              <a class="hero__action hero__action--outline" href="#our-story" data-track="hero_watch_sign_language">Watch in Sign Language</a>
            </div>
          </div>
        </div>
        <div class="hero__counter" aria-hidden="true">
          <span class="hero__counter-num" data-hero-counter-num>01 / 03</span>
          <span class="hero__counter-name" data-hero-counter-name>SAFARI</span>
        </div>
        <div class="hero__rail" aria-hidden="true">
          <span class="hero__rail-dot is-active" data-hero-dot="0"></span>
          <span class="hero__rail-dot" data-hero-dot="1"></span>
          <span class="hero__rail-dot" data-hero-dot="2"></span>
        </div>
        <a class="hero__scroll-cue" href="#our-story" aria-label="Scroll the journey">
          <span>Scroll the journey</span>
          <span class="hero__scroll-beam" aria-hidden="true"></span>
        </a>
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
