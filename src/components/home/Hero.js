import safariKilimanjaroPhoto from '../../assets/images/hero-tanzania-safari.jpg';
import heroRealSafariSigning from '../../assets/images/hero/hero-real-safari-signing.jpg';
import heroRealKiliTeam from '../../assets/images/hero/hero-real-kili-team.jpg';
import heroRealKiliCamp from '../../assets/images/hero/hero-real-kili-camp.jpg';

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
          <img class="hero__background is-active" data-hero-photo src="${heroRealSafariSigning}" alt="A Deaf Safaris guide and travellers sharing stories in sign language over coffee overlooking the Tanzanian savannah." width="1280" height="719" fetchpriority="high" />
          <img class="hero__background hero__background--mountain" data-hero-photo src="${heroRealKiliTeam}" alt="Deaf Safaris climbers celebrating on Mount Kilimanjaro holding the Deaf Safaris Tanzania banner." width="1280" height="960" aria-hidden="true" loading="lazy" decoding="async" />
          <img class="hero__background hero__background--summit" data-hero-photo src="${heroRealKiliCamp}" alt="Snow-capped Mount Kilimanjaro towering above a high-altitude expedition tent on the Lemosho route." width="1536" height="1552" aria-hidden="true" loading="lazy" decoding="async" />
        </div>
        <div class="hero__shade" aria-hidden="true"></div>
        <div class="hero__grain" aria-hidden="true"></div>
        <div class="container hero__body">
          <div class="hero__intro">
            <p class="hero__script-kicker">Tanzania Beyond Words</p>
            <h1 id="hero-heading" class="hero__slide-text"><span data-hero-copy="0" class="is-active">DEAF SAFARIS<br />TANZANIA</span><span data-hero-copy="1" aria-hidden="true">DEAF SAFARIS<br />TANZANIA</span><span data-hero-copy="2" aria-hidden="true">DEAF SAFARIS<br />TANZANIA</span></h1>
            <p class="hero__subtitle hero__slide-text sr-only"><span data-hero-copy="0" class="is-active">Wildlife, Culture &amp; Mountain Adventure</span><span data-hero-copy="1" aria-hidden="true">Above the Clouds, Beyond Limits</span><span data-hero-copy="2" aria-hidden="true">Azure Plains and Golden Horizons</span></p>
            <p class="hero__description hero__slide-text"><span data-hero-copy="0" class="is-active">A Deaf-led Tanzania outfitter crafting <strong>barrier-free wildlife safaris &amp; Kilimanjaro climbs</strong> — signing guides, tailor-made routes, and deeply visual journeys built to carry you safely to the roof of Africa.</span><span data-hero-copy="1" aria-hidden="true">Climb Africa’s highest peak with <strong>sign-language guided support at every step</strong> — WFR-trained local teams, steady acclimatization, and visual briefings built to guide you safely above the clouds.</span><span data-hero-copy="2" aria-hidden="true">Experience <strong>wide-open Tanzanian savannahs through visual storytelling</strong> — expert Deaf and signing guides sharing wildlife tracking, culture, and unforgettable moments across Tanzania.</span></p>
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
