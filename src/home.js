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

      <section class="local-feature transformation-feature">
        <div class="transformation-duo">
          <img src="/assets/dog-before-rescue.jpg" alt="A frightened stray dog hesitating before an offered hand" width="1200" height="800" loading="lazy">
          <img src="/assets/dog-after-rescue.jpg" alt="A rescued dog resting peacefully on a caregiver's lap" width="1200" height="800" loading="lazy">
        </div>
        <div class="local-copy">
          <div class="eyebrow">The transformation</div>
          <h2>From disconnection to connection.</h2>
          <p>A visual exploration of our unconsciousness, what we escape, and how we transform.</p>
          <div class="actions">
            <a class="home-pill-primary" href="/transformation/">Explore the transformation ${arrowRight}</a>
          </div>
        </div>
      </section>

      <section class="local-feature">
        <img src="/assets/stockton-dog-cat.webp" alt="Illustration of a dog and cat resting together" width="900" height="600" loading="lazy">
        <div class="local-copy">
          <div class="eyebrow">The Stockton chapter · California</div>
          <h2>Where ideas meet reality.</h2>
          <p>Putting our purpose into practice. In Stockton, California, we investigate unmet needs and develop practical ways to address them.</p>
          <div class="actions">
            <a class="home-pill-primary" href="/workspace.html">Explore local work ${arrowUpRight}</a>
          </div>
        </div>
      </section>

      <div class="home-closing">
        <span>See clearly. Act locally.</span>
        <span>Independent inquiry and practical experimentation.</span>
      </div>
    </div>
  `;
}
