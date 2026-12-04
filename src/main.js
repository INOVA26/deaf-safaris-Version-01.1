// Layout & site-wide chrome
import { Header, initHeader } from './components/layout/Header.js';
import { PageBanner } from './components/layout/PageBanner.js';
import { Footer, initFooter } from './components/layout/Footer.js';
import { Chat, initChat } from './components/layout/Chat.js';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp.js';

// Active homepage sections (in visual order)
import { Hero, SafariPlanner, initHeroPlanner } from './components/home/Hero.js';
import { TrustStrip } from './components/home/TrustStrip.js';
import { About, WhyDeafSafaris } from './components/home/HomeStory.js';
import { DiscoverTanzania } from './components/home/DiscoverTanzania.js';
import {
  PopularPackages,
  initPopularPackages,
} from './components/home/PopularPackages.js';
import { CulturalHeritage } from './components/home/CulturalHeritage.js';
import { KilimanjaroFeatures } from './components/home/KilimanjaroFeatures.js';
import {
  ShowcaseBanner,
  initShowcaseBanner,
} from './components/home/ShowcaseBanner.js';
import { TripCards, initTripCards } from './components/home/TripCards.js';
import { PartnerEcosystem } from './components/home/PartnerEcosystem.js';
import { GalleryResources } from './components/home/GalleryPreview.js';
import { Guides } from './components/home/Guides.js';
import {
  VisitorReviewsBand,
  initVisitorReviewsBand,
} from './components/home/VisitorReviewsBand.js';

// Dedicated inner pages (routed by hash in syncPageView)
import {
  BookingRequest,
  initBookingRequest,
} from './components/pages/BookingRequest.js';
import {
  TravelInsights,
  initTravelInsights,
} from './components/pages/TravelInsights.js';
import { SafariResults, initSafariResults } from './components/pages/SafariResults.js';
import { AboutPage, initAboutPage } from './components/pages/AboutPage.js';
import { MissionVisionPage } from './components/pages/MissionVisionPage.js';
import { CertificatesPage } from './components/pages/CertificatesPage.js';
import { Planning, initPlanning } from './components/pages/Planning.js';
import { PhotoGallery, initPhotoGallery } from './components/pages/PhotoGallery.js';
import {
  DestinationListings,
  initDestinationListings,
} from './components/pages/DestinationListings.js';
import {
  DestinationPages,
  detailPlaces,
  initDestinationPages,
} from './components/pages/DestinationPages.js';
import { Reviews, initReviews } from './components/pages/Reviews.js';
import { Enquiry, initEnquiry } from './components/pages/Enquiry.js';

// Data, utilities & stylesheets
import { galleryPhotos } from './data/galleryPhotos.js';
import { initResponsiveRows } from './utils/responsiveRows.js';
import { initHeroBackdrop } from './utils/heroBackdrop.js';
import { initGalleryCarousel } from './utils/galleryCarousel.js';
import { initPlannerDropdowns } from './utils/plannerDropdowns.js';
import { initAnalytics } from './utils/analytics.js';
import { safariSearchHash } from './utils/safariSearch.js';
import { initTourDisclosure } from './utils/tourDisclosure.js';
import { initScrollReveal } from './utils/scrollReveal.js';
import './styles/global.css';
import './styles/components.css';

const app = document.querySelector('#app');
let visiblePage = null;

app.innerHTML = `
  <div class="page-intro">
    ${Header()}
    <main id="main-content" tabindex="-1">
      <div id="page-banner" hidden></div>
      ${Hero()}
      ${TrustStrip()}
      ${About()}
      ${DiscoverTanzania()}
      ${PopularPackages()}
      ${WhyDeafSafaris()}
      ${CulturalHeritage()}
      ${KilimanjaroFeatures()}
      ${ShowcaseBanner()}
      ${TripCards()}
      ${PartnerEcosystem()}
      ${SafariPlanner()}
      ${GalleryResources()}
      ${Guides()}
      ${VisitorReviewsBand()}
      <section class="booking-cta-band" aria-labelledby="booking-cta-heading">
        <div class="container">
          <div class="booking-cta-band__card">
            <p class="booking-cta-band__script">Ready to Explore?</p>
            <h2 id="booking-cta-heading">Book Your Tanzania Safari</h2>
            <p>Fill out our quick 3-step booking request and send your safari details directly to our Deaf-led team on WhatsApp — no payment required.</p>
            <a class="booking-cta-band__btn" href="#booking-request" data-track="book_now_click">Open Booking Form →</a>
          </div>
        </div>
      </section>
      ${BookingRequest()}
      ${TravelInsights()}
      ${SafariResults()}
      ${AboutPage()}
      ${MissionVisionPage()}
      ${CertificatesPage()}
      ${Planning()}
      ${PhotoGallery()}
      ${DestinationListings()}
      ${DestinationPages()}
      ${Reviews()}
      ${Enquiry()}
    </main>
  </div>
  ${Footer()}
  ${Chat()}
  ${FloatingWhatsApp()}
`;

const disposeResponsiveRows = initResponsiveRows();
const disposeHeader = initHeader();
const disposeTourDisclosure = initTourDisclosure();
const disposeScrollReveal = initScrollReveal();
const disposeFooter = initFooter();
const disposeChat = initChat();
const disposeHeroBackdrop = initHeroBackdrop(document.querySelector('.hero'));
const disposeAboutPage = initAboutPage();
const disposeDestinationPages = initDestinationPages();
const disposePhotoGallery = initPhotoGallery();
const disposeReviews = initReviews();
const disposeShowcaseBanner = initShowcaseBanner();
const disposePopularPackages = initPopularPackages();
const disposeVisitorReviewsBand = initVisitorReviewsBand();
const disposeGalleryCarousel = initGalleryCarousel();
const disposeTravelInsights = initTravelInsights();
const disposeBookingRequest = initBookingRequest();
const disposeAnalytics = initAnalytics();
initEnquiry();
const disposeHeroPlanner = initHeroPlanner((answers) => {
  window.location.hash = safariSearchHash(answers);
});
const disposePlannerDropdowns = initPlannerDropdowns();
function restorePlanner(search) {
  for (const [name, value] of Object.entries(search)) {
    const select = document.querySelector(`#hero-${name}`);
    select.value = value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }
}
function chooseDestination(destination) {
  restorePlanner({ destination });
  window.location.hash = '#hero-planner';
  syncPageView();
  document.querySelector('#hero-planner').scrollIntoView();
  document
    .querySelector(
      '.hero__select-trigger:not([hidden]), #hero-destination:not([hidden])',
    )
    .focus({ preventScroll: true });
}
const disposeTripCards = initTripCards(chooseDestination);
const disposeDestinationListings = initDestinationListings(
  undefined,
  chooseDestination,
);
const disposePlanning = initPlanning(undefined, chooseDestination);
const results = initSafariResults({
  onEdit(search) {
    restorePlanner(search);
    window.location.hash = '#hero-planner';
    syncPageView();
    document.querySelector('#hero-planner').scrollIntoView();
    document
      .querySelector(
        '.hero__select-trigger:not([hidden]), #hero-destination:not([hidden])',
      )
      .focus({ preventScroll: true });
  },
  onPlan(search) {
    restorePlanner(search);
    window.location.hash = '#enquiries';
    syncPageView();
    document
      .querySelector('#hero-planner')
      .dispatchEvent(new Event('planner:choose', { cancelable: true }));
  },
});
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    disposeTourDisclosure();
    disposeScrollReveal();
    disposeResponsiveRows();
    disposeHeader();
    disposeFooter();
    disposeChat();
    disposeHeroBackdrop();
    disposeAboutPage();
    disposeDestinationPages();
    disposePhotoGallery();
    disposeReviews();
    disposeShowcaseBanner();
    disposePopularPackages();
    disposeVisitorReviewsBand();
    disposeGalleryCarousel();
    disposeTravelInsights();
    disposeBookingRequest();
    disposeAnalytics();
    disposeHeroPlanner();
    disposePlannerDropdowns();
    disposeTripCards();
    disposeDestinationListings();
    disposePlanning();
    results.dispose();
    document.removeEventListener('click', preparePlaceEnquiry);
    window.removeEventListener('hashchange', syncPageView);
  });
}

function syncPageView() {
  const safariPage = window.location.hash.split('?')[0] === '#safaris';
  const aboutPage = window.location.hash === '#about';
  const reviewsPage = window.location.hash === '#reviews';
  const wasSafariPage = document.body.classList.contains('safaris-page');
  const wasAboutPage = document.body.classList.contains('about-page-view');
  const wasReviewsPage = document.body.classList.contains('reviews-page');
  document.body.classList.toggle('safaris-page', safariPage);
  document.body.classList.toggle('about-page-view', aboutPage);
  document.body.classList.toggle('reviews-page', reviewsPage);
  const extraPages = [
    'enquiries',
    'booking-request',
    'planning',
    'photo-gallery',
    'traveller-destinations',
    'travel-insights',
    'mission-vision',
    'certificates',
    ...detailPlaces.map((place) => `place-${place.id}`),
  ];
  const extraPage = extraPages.find((id) => window.location.hash === `#${id}`);
  const wasExtraPage = document.body.classList.contains('detail-page');
  document.body.classList.toggle('detail-page', Boolean(extraPage));
  const activePage =
    extraPage ||
    (aboutPage ? 'about' : safariPage ? 'safaris' : reviewsPage ? 'reviews' : null);
  const pageChanged = visiblePage !== activePage;
  visiblePage = activePage;
  document.body.classList.toggle('home-page', !activePage);
  for (const section of document.querySelector('#main-content').children) {
    if (section.id === 'page-banner') continue;
    section.hidden = activePage
      ? section.id !== activePage
      : ['safaris', 'about', 'reviews', ...extraPages].includes(section.id);
  }
  const detailTitles = {
    ...Object.fromEntries(
      detailPlaces.map((place) => [`place-${place.id}`, place.name]),
    ),
    about: 'About us',
    reviews: 'Traveller reviews',
    enquiries: 'Plan your safari',
    'booking-request': 'Book your safari',
    planning: 'Planning your journey',
    'photo-gallery': 'Photo gallery',
    'traveller-destinations': 'Explore Tanzania',
    'travel-insights': 'Travel insights',
    'mission-vision': 'Our mission & vision',
    certificates: 'Certificates',
  };
  const banner = document.querySelector('#page-banner');
  const showBanner = Boolean(activePage && !safariPage && !reviewsPage);
  banner.hidden = !showBanner;
  document.body.classList.toggle('page-with-banner', showBanner);
  if (showBanner && pageChanged) {
    const place = detailPlaces.find((item) => `place-${item.id}` === activePage);
    banner.innerHTML = PageBanner({
      title: detailTitles[activePage],
      photo: place?.photos?.[0] || (aboutPage ? galleryPhotos[0] : undefined),
      variant: place ? 'destination' : undefined,
    });
  }
  document.title = extraPage
    ? `${detailTitles[extraPage]} | Deaf Safaris`
    : aboutPage
      ? 'About us | Deaf Safaris'
      : safariPage
        ? 'Explore safaris | Deaf Safaris'
        : reviewsPage
          ? 'Traveller reviews | Deaf Safaris'
          : 'Deaf Safaris | Your Next Adventure. Beyond Words.';
  if (extraPage) {
    if (pageChanged) {
      const target = document.getElementById(extraPage);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  } else if (aboutPage) {
    if (!wasAboutPage) {
      document.querySelector('#about-page-heading').focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  } else if (safariPage) {
    results.render();
    if (!wasSafariPage) {
      document.querySelector('#safari-results-heading').focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  } else if (reviewsPage) {
    if (!wasReviewsPage) {
      document.querySelector('#reviews-heading').focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  } else if (wasSafariPage || wasAboutPage || wasReviewsPage || wasExtraPage) {
    const target = document.getElementById(window.location.hash.slice(1) || 'home');
    target?.setAttribute('tabindex', '-1');
    target?.focus({ preventScroll: true });
    target?.scrollIntoView();
  }
  if (showBanner && pageChanged) {
    banner.querySelector('h1').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function preparePlaceEnquiry(event) {
  const link = event.target.closest('[data-place-brief]');
  if (!link) return;
  const notes = document.querySelector('#preferences');
  const brief = `Destination: ${link.dataset.placeBrief}`;
  if (!notes.value.includes(brief) && notes.value.length + brief.length < 2000)
    notes.value = `${brief}\n${notes.value}`;
  document.querySelector('#enquiry-form').hidden = false;
  document.querySelector('#brief-result').hidden = true;
  document.querySelector('#brief-status').textContent =
    `Planning a visit to ${link.dataset.placeBrief}. Your existing notes are preserved.`;
}
document.addEventListener('click', preparePlaceEnquiry);

window.addEventListener('hashchange', syncPageView);
syncPageView();
