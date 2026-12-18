import kiliTeamPhoto from '../../assets/images/hero/hero-real-kili-team.jpg';

export function KilimanjaroFeatures() {
  return `
    <section
      id="kilimanjaro-guide"
      class="fig-kili-banner"
      aria-labelledby="kili-section-heading"
    >
      <img
        class="fig-kili-banner__bg"
        src="${kiliTeamPhoto}"
        alt="Deaf Safaris climbers celebrating above the clouds on Mount Kilimanjaro."
        width="1280"
        height="960"
        loading="lazy"
        decoding="async"
      />
      <div class="fig-kili-banner__shade" aria-hidden="true"></div>

      <div class="lux-container fig-kili-banner__inner">
        <p class="fig-kili-banner__script">Roof of Africa · 5,895 m</p>
        <h2 id="kili-section-heading" class="fig-kili-banner__title">
          Mount Kilimanjaro &amp; Mount Meru Expeditions
        </h2>
        <p class="fig-kili-banner__lead">
          A non-technical, high-altitude trek to Uhuru Peak — Africa’s highest summit and the
          world’s largest free-standing mountain. Every climb is led by our own Arusha mountain team
          in your preferred sign language across Lemosho, Machame, Marangu, Rongai, and Shira
          routes.
        </p>
        <a class="fig-kili-banner__cta" href="#place-kilimanjaro">
          Plan My Kilimanjaro Climb
        </a>
      </div>
    </section>
  `;
}

export function initKilimanjaroFeatures() {
  return () => {};
}
