const arrowRight = '<svg class="ico-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
const arrowUpRight = '<svg class="ico-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>';

export function homePage() {
  return `
    <section class="homehero">
      <div aria-label="Illustration of a person, dog, and cat overlooking a city at sunset" class="hero-image" role="img" style="background-image:url('/assets/hero-stewardship.webp')"></div>
      <div class="herocopy">
        <h1>From survival<br>to stewardship.</h1>
        <p class="lead">Crossover explores how changes in consciousness and technology could enable us to move beyond the struggle for survival and make the care of existence itself our primary purpose.</p>
        <div class="actions">
          <a class="home-pill-primary" href="/crossover">Explore the idea ${arrowRight}</a>
          <a class="home-pill-secondary" href="/workspace.html">Our work in Stockton ${arrowUpRight}</a>
        </div>
      </div>
    </section>

    <div class="home-inner">
      <div class="pillars">
        <a class="pillar" href="/crossover">
          <span class="pillar-icon" aria-hidden="true"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 48 48"><path d="M3 24Q24 0 45 24Q24 48 3 24Z"></path><circle cx="24" cy="24" r="7"></circle></svg></span>
          <div>
            <div class="eyebrow">01 · Realization</div>
            <h2>The Crossover</h2>
            <p>The shift from unconscious identification with thought to direct connection with reality.</p>
            <span class="pillar-link">Understand the shift ${arrowRight}</span>
          </div>
        </a>
        <a class="pillar" href="/post-scarcity">
          <span class="pillar-icon" aria-hidden="true"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 48 48"><path d="M4 15L24 4L44 15L24 26Z M4 24L24 35L44 24 M4 33L24 44L44 33"></path></svg></span>
          <div>
            <div class="eyebrow">02 · Liberation</div>
            <h2>Post-scarcity</h2>
            <p>Exploring how we might meet our needs without spending our lives struggling to secure them.</p>
            <span class="pillar-link">Explore the transition ${arrowRight}</span>
          </div>
        </a>
        <a class="pillar" href="/stewardship">
          <span class="pillar-icon" aria-hidden="true"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 48 48"><path d="M7 42Q9 22 36 9M14 34Q2 9 42 4Q42 37 14 34Z"></path></svg></span>
          <div>
            <div class="eyebrow">03 · Purpose</div>
            <h2>Stewardship</h2>
            <p>Discovering meaning and fulfillment through caring for the world of which we are a part.</p>
            <span class="pillar-link">Find a different purpose ${arrowRight}</span>
          </div>
        </a>
      </div>

      <section class="explore-further" aria-labelledby="explore-further-heading">
        <div class="explore-further-head">
          <div id="explore-further-heading" class="eyebrow">Explore further</div>
        </div>
        <div class="explore-further-grid">
          <a class="explore-card" href="/teachings">
            <img src="/assets/teachings-essay-thumb.webp" alt="A caregiver crouching to offer an open hand to a wary stray dog" width="1200" height="800" loading="lazy">
            <div class="explore-card-copy">
              <h3>Teachings</h3>
              <p class="explore-card-sub">Unconsciousness, the pain-body and divinity.</p>
              <p>Essays and visual explorations of our disconnection from reality and the possibility of returning to it.</p>
              <span class="pillar-link">Explore the teachings ${arrowRight}</span>
            </div>
          </a>
          <a class="explore-card" href="/workspace.html">
            <img src="/assets/stockton-dog-cat.webp" alt="Illustration of a dog and cat resting together" width="900" height="600" loading="lazy">
            <div class="explore-card-copy">
              <h3>The Stockton Chapter</h3>
              <p class="explore-card-sub">Where ideas meet reality.</p>
              <p>Investigating unmet needs and practical ways to address them.</p>
              <span class="pillar-link">Explore the work ${arrowRight}</span>
            </div>
          </a>
          <a class="explore-card" href="/cat-at-the-door">
            <img src="/assets/community-cat.jpg" alt="Illustration of a community cat outdoors" width="320" height="224" loading="lazy">
            <div class="explore-card-copy">
              <h3>The Cat at the Door</h3>
              <p class="explore-card-sub">An evolving encounter.</p>
              <p>Meet Chompers and Whisper, two community cats, and follow the story of their care.</p>
              <span class="pillar-link">Read the article ${arrowRight}</span>
            </div>
          </a>
        </div>
      </section>

      <div class="home-closing">
        <span>See clearly. Act locally.</span>
        <span>Independent inquiry and practical experimentation.</span>
      </div>
    </div>
  `;
}
