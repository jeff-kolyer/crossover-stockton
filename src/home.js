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
        <div class="two-col" style="align-items:center;gap:28px">
          <div class="reading">
            <p class="eyebrow">December 3, 2026 · Stewardship Spotlight</p>
            <h2>An overlooked challenge of planetary stewardship.</h2>
            <p>Millions of cats live among us without necessarily having someone responsible for their daily care.</p>
            <p>What does it actually mean to be a community cat? And what responsibility does the community have for that animal?</p>
          </div>
          <figure style="margin:0">
            <img src="/assets/community-cat.jpg" alt="An ear-tipped tabby community cat sitting outdoors" loading="lazy" style="display:block;width:100%;height:auto;border-radius:10px">
          </figure>
        </div>
        <div class="scale-grid" style="margin-top:24px">
          <div class="scale-card">
            <strong>30–40M</strong>
            <span>Estimated community cats living outdoors in the United States. (${source('https://humanepro.org/page/managing-community-cats', 'HumanePro')})</span>
          </div>
          <div class="scale-card">
            <strong>27.7%</strong>
            <span>Recorded cat outcomes classified as field returns or spay/neuter releases in Stockton Animal Services’ 2025 reports (1,073 of 3,880).</span>
          </div>
        </div>
        <div class="reading" style="margin-top:20px">
          <p>In nearby Ripon, new restrictions on feeding stray and feral cats bring these questions into everyday community life. How do we organize compassion rather than simply restrict it?</p>
          <div class="actions">
            <a class="btn primary" href="/community-cat">Read The Community Cat →</a>
            <a class="btn" href="/ripon-dilemma">Read The Ripon Dilemma →</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="reading">
          <p class="eyebrow">Research · Understanding the animal care gap</p>
          <h2>Community cats. Stray dogs.</h2>
        </div>
        <div class="two-col" style="margin:18px 0;gap:16px">
          <div class="info-card">
            <h3>Community cats</h3>
            <p>Recognized in Stockton’s municipal code as a distinct category of animal.</p>
          </div>
          <div class="info-card">
            <h3>Stray dogs</h3>
            <p>No equivalent designation as community dogs.</p>
          </div>
        </div>
        <div class="reading">
          <p>Dogs and cats enter our animal care system in nearly equal numbers—4,068 cat intakes and 4,042 dog intakes in Stockton Animal Services’ 2025 kennel reports. Yet we have developed very different approaches to their lives outside human households.</p>
          <p>Why? What happens to these animals under each system? And what can we learn from the public records?</p>
        </div>
        <div class="info-card" style="margin-top:20px">
          <p class="eyebrow">Public data · Stockton Animal Services</p>
          <p style="font-size:1.75rem;font-weight:700;margin:4px 0 6px;letter-spacing:-.02em">7,183</p>
          <p>Field-service case records (October 2025–September 2026) obtained through a Crossover public records request, alongside 2024–2025 shelter intake and outcome statistics.</p>
          <div class="actions">
            <a class="btn primary" href="/explore/animal-care/">Open the Animal Services Data Explorer</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section soft-band">
      <div class="wrap">
        <div class="reading">
          <p class="eyebrow">Stewardship in practice</p>
          <h2>From a burden to a purpose.</h2>
          <p>We ordinarily regard stray animals as a problem that needs to be managed. But what if caring for these animals became something that enriched the lives of the people in a community?</p>
          <p>Instead of asking how we can get these animals out of our way, we begin asking how we can organize our lives to include their care.</p>
          <p>As with so many human problems, lasting improvement begins with consciousness. It means people recognizing their responsibility to sterilize, socialize, and properly care for their animals. It means becoming aware of the consequences of our own behavior rather than leaving those consequences for someone else to manage.</p>
          <p>Technology can expand our capacity to care, but consciousness determines whether we use that capacity responsibly.</p>
          <p>That is the crossover itself, expressed in something tangible: animals once regarded as a burden become an opportunity for meaningful human purpose.</p>
        </div>
        <div class="two-col" style="margin-top:24px;gap:24px;align-items:center">
          <figure style="margin:0">
            <img src="/assets/community-animal-park.jpg" alt="Architectural concept illustration of a Community Animal Park with timber pavilions, solar panels, wildflowers, dogs, and visitors" loading="lazy" style="display:block;width:100%;height:auto;border-radius:10px">
          </figure>
          <div class="info-card">
            <p class="eyebrow">A Crossover proposal</p>
            <h3>The Community Animal Park</h3>
            <p>Exploring how an animal care system could organize human compassion around the actual needs of animals.</p>
            <p style="margin-top:12px"><a class="text-link" href="/community-animal-park">Explore the proposal →</a></p>
          </div>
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
