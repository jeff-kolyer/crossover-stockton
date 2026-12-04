const source = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;

export function homePage() {
  return `
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">The Animal Outside the Door</p>
          <h1>Wanting to help is simpler than knowing how.</h1>
          <p class="lead">Most of the time, we’re absorbed in our own lives—our responsibilities, security, possessions, relationships, and plans. An animal outside the door may barely register.</p>
          <p>Crossover calls this <em>unconsciousness</em>: living largely through evolutionary conditioning, experiencing the world mainly in relation to ourselves. That isn’t a judgment about good or bad people. It’s a condition we can all recognize.</p>
          <div class="actions">
            <a class="btn primary" href="/work">See the work in Stockton</a>
            <a class="btn" href="/crossover">Read the philosophy</a>
          </div>
        </div>
        <figure>
          <img src="/assets/animal-outside-door.png" alt="Illustration of a dog standing outside an open front door" width="1024" height="1536" fetchpriority="high">
          <figcaption class="caption">A stray dog at your doorstep. (Illustrative image.)</figcaption>
        </figure>
      </div>
    </section>

    <section class="section soft-band">
      <div class="wrap">
        <div class="reading">
          <p class="eyebrow">The scale of the problem</p>
          <h2>One doorstep connects to millions of lives.</h2>
          <p>Across the United States, millions of dogs and cats live in the gap between human goodwill and functioning care systems.</p>
        </div>
        <div class="scale-grid">
          <div class="scale-card">
            <strong>30–40M</strong>
            <span>Estimated community cats living outdoors in the United States.</span>
          </div>
          <div class="scale-card">
            <strong>5.8M</strong>
            <span>Approximate U.S. dog and cat shelter and rescue admissions in 2025.</span>
          </div>
        </div>
        <p class="sources">Sources: ${source('https://humanepro.org/page/managing-community-cats', 'HumanePro')} and ${source('https://www.shelteranimalscount.org/2025-report', 'Shelter Animals Count 2025 report')}.</p>
        <p style="margin-top:16px"><a class="text-link" href="/explore/animal-care/">Explore current data from Stockton →</a></p>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="reading">
          <p class="eyebrow">Planetary stewardship in miniature</p>
          <h2>The Ripon dilemma</h2>
          <p>In nearby Ripon, California, the City Council voted in November 2026 to restrict feeding stray and feral cats on public property without written authorization.</p>
        </div>
        <div class="video-layout">
          <div>
            <div class="video-frame">
              <iframe src="https://www.youtube-nocookie.com/embed/x7_BDjM662k" title="CBS News Sacramento report on Ripon cat-feeding restrictions" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
            <p class="caption">CBS News Sacramento report on the Ripon vote (Nov 2026). ${source('https://www.youtube.com/watch?v=x7_BDjM662k', 'Watch on YouTube')} · ${source('https://www.cityofripon.org/392/Meeting-Agendas-Minutes', 'City of Ripon meeting records')}.</p>
          </div>
          <div class="two-col" style="grid-template-columns:1fr;gap:16px">
            <div class="info-card">
              <h3>Why residents feed</h3>
              <p>People see hungry animals in front of them and want to prevent suffering. Leaving an animal to starve feels wrong when food is right in the kitchen.</p>
            </div>
            <div class="info-card">
              <h3>Why others worry</h3>
              <p>Unplanned feeding can concentrate unsterilized cats, increase sanitation and neighborhood friction, spread disease, and put pressure on local wildlife.</p>
            </div>
            <div class="info-card">
              <h3>What Crossover asks instead</h3>
              <p>We don’t ask you to pick a side. We ask: <strong>what is actually happening, and what system would best care for the cats, the wildlife, and the community?</strong></p>
              <p style="margin-top:12px"><a class="text-link" href="/ripon-dilemma">Read article: The Ripon Dilemma →</a></p>
              <p style="margin-top:8px"><a class="text-link" href="/community-animal-park">Read the proposal: The Community Animal Park →</a></p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section soft-band">
      <div class="wrap reading">
        <p class="eyebrow">Local public records</p>
        <h2>Understanding the animal care gap</h2>
        <p>Before proposing solutions in Stockton, we need to see what is actually happening. Explore 2024–2025 Stockton Animal Services kennel intake and outcome figures alongside 7,183 redacted field-service call records (October 2025–September 2026) in our standalone data explorer.</p>
        <div class="actions">
          <a class="btn primary" href="/explore/animal-care/">Explore the data</a>
          <a class="btn" href="/community-cat">Spotlight: The Community Cat →</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="time-return" style="margin-top:0;padding-top:0;border-top:0">
          <p class="eyebrow">How can we help?</p>
          <h3>From awareness to action.</h3>
          <p>Crossover explores three connected ideas: recognizing our unconsciousness, understanding the possibilities of post-scarcity, and becoming conscious stewards of the living world. In Stockton, we are putting those ideas into practice.</p>
        </div>

        <div class="nav-cards">
          <a class="nav-card" href="/crossover">
            <strong>The Crossover →</strong>
            <span>From thinking to being: consciousness, conditioning, and participating in reality directly.</span>
          </a>
          <a class="nav-card" href="/post-scarcity">
            <strong>Post-Scarcity →</strong>
            <span>What is our time for when machines can do more of the work? Possibilities and real dangers.</span>
          </a>
          <a class="nav-card" href="/stewardship">
            <strong>Stewardship →</strong>
            <span>Caring for the living Earth: cats, rabbits, neighbors, and systems that work together.</span>
          </a>
          <a class="nav-card" href="/work">
            <strong>The Work in Stockton →</strong>
            <span>Where philosophy meets reality: field investigations, public records, and the Stockton tracker.</span>
          </a>
        </div>
      </div>
    </section>
  `;
}
