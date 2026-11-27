import { ContactPrompt } from './ContactPrompt.js';
import teamPhoto from '../assets/images/team-group.jpeg';
import mountainPhoto from '../assets/images/hero-kilimanjaro.jpg';
import plainsPhoto from '../assets/images/destinations/serengeti-2.jpg';

const star =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1Z"/></svg>';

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
      <div class="hero__backdrop">
        <img class="hero__background is-active" data-hero-photo src="${teamPhoto}" alt="The Deaf Safaris team holding their banner at the Kilimanjaro summit sign." width="975" height="1280" fetchpriority="high" />
        <img class="hero__background hero__background--mountain" data-hero-photo src="${mountainPhoto}" alt="Kilimanjaro’s snowy summit above the clouds." width="1280" height="853" aria-hidden="true" loading="lazy" decoding="async" />
        <img class="hero__background" data-hero-photo src="${plainsPhoto}" alt="An acacia tree on the golden Serengeti plains." width="1280" height="853" aria-hidden="true" loading="lazy" decoding="async" />
      </div>
      <div class="hero__shade" aria-hidden="true"></div>
      <div class="container hero__body">
        <div class="hero__intro">
          <h1 id="hero-heading" class="hero__slide-text"><span data-hero-copy="0" class="is-active">Adventure for<br />Today &amp; Tomorrow</span><span data-hero-copy="1" aria-hidden="true">Kilimanjaro.<br />A different perspective.</span><span data-hero-copy="2" aria-hidden="true">Serengeti.<br />Room to discover.</span></h1>
          <p class="hero__description hero__slide-text"><span data-hero-copy="0" class="is-active">From the heights of Kilimanjaro to the wilds of the Serengeti, discover Tanzania through shared experiences. Start a journey shaped around you.</span><span data-hero-copy="1" aria-hidden="true">Discover mountain landscapes above the clouds. Plan your Kilimanjaro journey with a route, pace and communication preferences discussed around you.</span><span data-hero-copy="2" aria-hidden="true">Wide-open plains, acacia trees and moments to observe wildlife. Explore Serengeti safari ideas and shape a journey around what inspires you.</span></p>
        </div>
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
            'Dates & season',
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
        <div class="hero__book-row">
          <a class="button hero__book-now" href="#booking-request" data-track="book_now_click">Book Now</a>
        </div>
        <p class="hero__planner-note sr-only" id="hero-planner-note" data-i18n="planner.note">Explore safari ideas, then create a personal brief. Draft itineraries; dates and sign-language support to be confirmed.</p>
      </div>
      <div class="hero__footer">
        <div class="hero__footer-inner">
          <div class="hero__facts" aria-label="Explore Deaf Safaris">
            <a href="#destinations"><strong>Explore</strong><span>Tanzania’s wildlife</span></a>
            <a href="#guides"><strong>Connect</strong><span>Share your preferences</span></a>
            <a href="#about"><strong>Discover</strong><span>Mountain landscapes</span></a>
          </div>
          <div class="hero__motion-controls">
            <a class="hero__scroll" href="#destinations"><span class="hero__mouse" aria-hidden="true"><span class="hero__mouse-wheel"></span></span><span>Scroll down</span></a>
          </div>
          <div class="hero__review-link">
            <div class="hero__review-previews" role="img" aria-label="Traveller story previews"><img src="${mountainPhoto}" alt="" width="32" height="32" loading="lazy" /><img src="${plainsPhoto}" alt="" width="32" height="32" loading="lazy" /><span class="hero__review-badge">${star}</span></div>
            <p>What visitors say<span>Preview traveller stories</span></p>
            <a class="button" href="#reviews">Visit our reviews</a>
            ${ContactPrompt()}
          </div>
        </div>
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
