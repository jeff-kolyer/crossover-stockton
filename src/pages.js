import { homePage } from './home.js';
import { communityAnimalPark } from './article-park.js';
import { articlePages } from './generated/articles.js';

const repo = 'https://github.com/jeff-kolyer/crossover-stockton';
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const external = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const intro = (label, title, lead) => `<section class="page-hero"><div class="wrap reading"><p class="eyebrow">${label}</p><h1>${title}</h1><p class="lead">${lead}</p></div></section>`;
const section = (className, title, body) => `<section class="section editorial-section ${className}"><div class="wrap reading"><h2>${title}</h2>${body}</div></section>`;
const arrowRight = '<svg class="ico-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
const onward = (href, label) => `<p class="onward"><a href="${href}">${label} ${arrowRight}</a></p>`;

function crossover() {
  return `
    <section class="homehero">
      <div aria-label="Watercolor illustration of a frightened dog crouching against a wall as a person reaches out a hand" class="hero-image hero-image--center" role="img" style="background-image:url('/assets/dog-before-rescue.jpg')"></div>
      <div class="herocopy">
        <div class="subhero-eyebrow">
          <span class="subhero-icon" aria-hidden="true"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 48 48"><path d="M3 24Q24 0 45 24Q24 48 3 24Z"></path><circle cx="24" cy="24" r="7"></circle></svg></span>
          <span class="eyebrow">01 · Realization</span>
        </div>
        <h1>A mind built <br>for survival.</h1>
        <p class="lead">A frightened stray dog retreats from the very person trying to save it. Its mind tells it to fear what could provide care and safety.</p>
      </div>
    </section>
  ` +
    `<section class="section editorial-section"><div class="wrap asym-grid"><h2>We are the dog.</h2><div class="asym-body">` +
      '<p>We recognize the dog’s disconnection from reality. But can we recognize our own?</p>' +
      '<p>We share the same evolutionary inheritance. Yet we build our identities, our enemies, and our entire civilization around the survival impulses of an animal mind.</p>' +
      '<p>The crossover is the realization that we are running on a biological program. It is the shift from unconsciously believing our thoughts to connecting directly with reality.</p>' +
    `</div></div></section>` +
    section('soft-band', 'Transformation.',
      '<p>When the dog is rescued and forms a connection, it enters a different state of being. Connection reveals that its mind was wrong.</p>' +
      '<figure class="doc-photo" style="margin:26px 0"><img src="/assets/dog-after-rescue.jpg" alt="Watercolor illustration of a rescued dog resting peacefully on a caregiver’s lap with a gentle hand on its head" loading="lazy" style="border-radius:12px"></figure>' +
      '<p>Humans carry that same survival program, layered with years of unsuffered pain. Eckhart Tolle calls this the pain-body. We see it erupt in our daily conflicts, our reactive anger, and our deepest resentments.</p>' +
      '<p>Much of what we pursue in life serves to distract us from what we feel. In escaping our own suffering, we create suffering for others.</p>' +
      '<p>For us, connection involves confronting the very pain we have organized our lives around escaping. As our need to escape reality diminishes, we discover an entirely different experience of being alive.</p>') +
    section('', 'From religion to reality.',
      '<p>The Gospels and Eckhart Tolle’s <em>A New Earth</em> point toward the same transformation. We have made one into religion and classified the other as New Age spirituality. Yet both point to something we can discover in reality itself.</p>' +
      '<p>Tolle describes our unconsciousness. The Gospels point to sin and repentance: recognizing our disconnection and confronting our wrongdoing.</p>' +
      '<p>In our understanding, Jesus is reality, not religion. Divinity is perfect connection to reality.</p>' +
      '<p>The parable of the sower describes our creaturely condition: distracted by our minds, our desires, and the cares of the world. Fruit grows through connection itself.</p>' +
      '<p>The egoic mind turns reality into concepts. We can talk about love without loving, and believe in Jesus without connecting to the reality he embodies.</p>' +
      '<p>The guiding works are words pointing to reality. Their purpose is realization, not belief.</p>') +
    `<section class="section editorial-section soft-band"><div class="wrap asym-grid"><h2>Love your enemies.</h2><div class="asym-body">` +
      '<p>When we see the truth of ourselves, we can see the truth of our enemies.</p>' +
      '<p>We recognize in them the same creature, the same unconsciousness, and the same possibility of transformation. We don’t judge them. We see them.</p>' +
      '<p>In the parable of the Prodigal Son, the older brother sees the wrongdoing. The father celebrates the return. Salvation is the return to reality, made possible by confronting and suffering what we have sought to escape.</p>' +
      '<p>When our lost dog finds its way home, we do not resent it for having been lost. We rejoice that it has returned.</p>' +
    `</div></div></section>` +
    `<section class="section editorial-section"><div class="wrap"><div class="fruit-closing">` +
      '<h2>The fruit.</h2>' +
      '<p>Caring for the least among us is the natural expression of connection to reality.</p>' +
      '<p>As our need to escape existence diminishes, we discover fulfillment in participating in it and caring for it.</p>' +
      '<p class="fruit-statement">From surviving existence to embracing its care.</p>' +
      '<div class="actions" style="margin-top:24px"><a class="home-pill-primary" href="/post-scarcity">Continue to Post-scarcity ' + arrowRight + '</a></div>' +
    `</div></div></section>`;
}

function postScarcity() {
  return `
    <section class="homehero homehero--spaced">
      <div aria-label="Watercolor illustration of a tracked robotic arm harvesting tomatoes in front of a greenhouse and solar-roofed cottage" class="hero-image hero-image--center" role="img" style="background-image:url('/assets/post-scarcity-hero.jpg')"></div>
      <div class="herocopy">
        <div class="subhero-eyebrow">
          <span class="subhero-icon" aria-hidden="true"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 48 48"><path d="M4 15L24 4L44 15L24 26Z M4 24L24 35L44 24 M4 33L24 44L44 33"></path></svg></span>
          <span class="eyebrow">02 · Liberation</span>
        </div>
        <h1>The possibility <br>of abundance.</h1>
        <p class="lead">Intelligent machines could increasingly construct homes, cultivate crops, manufacture goods, transport materials and maintain infrastructure with minimal human intervention.</p>
      </div>
    </section>
  ` +
    `<section class="section editorial-section"><div class="wrap split-feature split-feature--text-left split-feature--mobile-text-first" style="padding:0">` +
      `<div class="split-copy"><h2>Post-scarcity</h2><p>Post-scarcity describes a theoretical economic state in which goods and services can be produced in great abundance with very little human labor, making them inexpensive or potentially free.</p></div>` +
      `<img src="/assets/post-scarcity-abundance.jpg" alt="Watercolor and ink-wash illustration of two robotic hands gently cupping soil with a green seedling growing toward warm sunlight" width="960" height="600" loading="lazy">` +
    `</div></section>` +
    `<section class="section editorial-section soft-band"><div class="wrap"><div class="reading"><h2>The enabling technologies</h2></div><div class="tech-grid">` +
      `<div class="tech-item"><h3><span class="tech-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg></span>Artificial intelligence</h3><p>AI extends automation into cognitive work. Intelligent systems could increasingly conduct research, develop medicines, design machines and solve complex engineering problems.</p></div>` +
      `<div class="tech-item"><h3><span class="tech-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg></span>Robotics</h3><p>Autonomous machines could perform much of the physical labor required to sustain civilization, from constructing buildings to maintaining infrastructure.</p></div>` +
      `<div class="tech-item"><h3><span class="tech-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></span>Energy</h3><p>Solar power, advanced nuclear technologies, energy storage and potentially nuclear fusion could provide abundant, inexpensive energy to power these systems.</p></div>` +
      `<div class="tech-item"><h3><span class="tech-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg></span>Manufacturing</h3><p>Automated factories, 3D printing and advanced recycling could make material goods less expensive to produce while reducing waste and resource consumption.</p></div>` +
      `<div class="tech-item"><h3><span class="tech-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg></span>Food and water</h3><p>Robotic farming, precision agriculture, vertical farming and emerging food production technologies could increase food availability. Desalination and water recycling could expand access to clean water.</p></div>` +
      `<div class="tech-item"><h3><span class="tech-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg></span>Healthcare</h3><p>AI-assisted diagnostics, biotechnology and automated medical systems could make treatment more accessible, personalized and effective.</p></div>` +
    `</div></div></section>` +
    `<section class="section editorial-section"><div class="wrap split-feature split-feature--text-left" style="padding:0">` +
      `<div class="split-copy"><h2>Liberation</h2>` +
      '<p>Post-scarcity does not mean unlimited resources. It represents the possibility of meeting our needs without spending much of our lives struggling to secure them. Achieving widespread abundance would also depend on how these technologies are deployed and their benefits distributed.</p>' +
      '<p><strong>Technology can free us from much of the labor of survival. Consciousness transforms what we do with that freedom.</strong></p>' +
      '<div class="actions" style="margin-top:26px"><a class="home-pill-primary" href="/stewardship">Explore stewardship ' + arrowRight + '</a></div></div>' +
      `<img src="/assets/post-scarcity-liberation.jpg" alt="Watercolor painting of a person resting peacefully outdoors under sunlit trees beside a calm dog" width="960" height="600" loading="lazy">` +
    `</div></section>`;
}

function stewardship() {
  return `
    <section class="homehero homehero--spaced">
      <div aria-label="Watercolor painting of a parent and young child planting a native sapling together beside a meadow stream" class="hero-image hero-image--center" role="img" style="background-image:url('/assets/stewardship-hero.jpg')"></div>
      <div class="herocopy">
        <div class="subhero-eyebrow">
          <span class="subhero-icon" aria-hidden="true"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 48 48"><path d="M7 42Q9 22 36 9M14 34Q2 9 42 4Q42 37 14 34Z"></path></svg></span>
          <span class="eyebrow">03 · Purpose</span>
        </div>
        <h1>The care of <br>existence itself.</h1>
        <p class="lead">Technology can free us from much of the labor of survival. Consciousness transforms what we do with that freedom.</p>
      </div>
    </section>

    <section class="section editorial-section">
      <div class="wrap asym-grid">
        <h2>A different purpose.</h2>
        <div class="asym-body">
          <p>As our need to escape existence diminishes, what brings us fulfillment changes. We begin to notice the living world around us and respond to its needs.</p>
          <p>We do not care for a hungry animal to become a good person. We care for it because its hunger has become real to us.</p>
          <p>Stewardship is the natural expression of connection to reality.</p>
        </div>
      </div>
    </section>

    <section class="section editorial-section soft-band">
      <div class="wrap">
        <div class="reading">
          <h2>Three possibilities.</h2>
          <p>Crossover explores the convergence of three possibilities:</p>
        </div>
        <div class="pillars pillars--open">
          <div class="pillar">
            <span class="pillar-icon" aria-hidden="true"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 48 48"><path d="M3 24Q24 0 45 24Q24 48 3 24Z"></path><circle cx="24" cy="24" r="7"></circle></svg></span>
            <div>
              <div class="eyebrow">01 · Consciousness</div>
              <h3>The rise of awareness</h3>
              <p>More people become aware of their evolutionary programming and the ways they escape reality.</p>
            </div>
          </div>
          <div class="pillar">
            <span class="pillar-icon" aria-hidden="true"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 48 48"><path d="M4 15L24 4L44 15L24 26Z M4 24L24 35L44 24 M4 33L24 44L44 33"></path></svg></span>
            <div>
              <div class="eyebrow">02 · Liberation</div>
              <h3>More time to care</h3>
              <p>Technology frees more of our time and energy from the struggle to secure our own existence.</p>
            </div>
          </div>
          <div class="pillar">
            <span class="pillar-icon" aria-hidden="true"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 48 48"><path d="M7 42Q9 22 36 9M14 34Q2 9 42 4Q42 37 14 34Z"></path></svg></span>
            <div>
              <div class="eyebrow">03 · Capacity to care</div>
              <h3>Greater capacity to care</h3>
              <p>Intelligent technologies expand our ability to understand, coordinate and deliver care throughout the living world.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section editorial-section">
      <div class="wrap split-feature" style="padding:0">
        <img src="/assets/stewardship-budget.jpg" alt="Watercolor illustration of a recovering dog resting peacefully on a warm blanket in a sunlit care room" width="960" height="600" loading="lazy">
        <div class="split-copy">
          <h2>A need does not arrive with a budget.</h2>
          <p>An injured dog may need transport, surgery, recovery and a stable home. It cannot pay for any of them.</p>
          <p>Imagine organizing our technological capacity around actual needs rather than purchasing power.</p>
          <p>Artificial intelligence could help us understand complex living systems. Robotics could assist with animal care, habitat restoration and environmental maintenance. Technology becomes an instrument of stewardship.</p>
        </div>
      </div>
    </section>

    <section class="section editorial-section soft-band">
      <div class="wrap interlude">
        <h2>The world is our yard.</h2>
        <p>We naturally care for what we are connected to. The crossover reveals connections beyond ourselves, our homes and our immediate surroundings.</p>
        <p>When we become aware of a community cat, we do not become part of its community. We become aware of a community we were always part of. Consciousness is not an achievement or a way to become a good person. As our need to escape reality diminishes, we become aware of the world in which we already live.</p>
        <p>A community cat needs food, water and shelter. Providing these seems simple, until we consider reproduction, disease, wildlife and the surrounding community.</p>
        <p>Stewardship involves understanding the needs of the whole living system and developing our capacity to care for it.</p>
      </div>
    </section>

    <section class="section editorial-section">
      <div class="wrap">
        <div class="reading">
          <p class="eyebrow">The Stockton chapter</p>
          <h2>Stewardship in practice.</h2>
          <p>In Stockton, California, we are beginning to explore what this means in practice.</p>
        </div>
        <div class="practice-grid">
          <a class="practice-card" href="/community-cat">
            <img src="/assets/community-cat.jpg" alt="Community cat outdoors" width="320" height="224" loading="lazy">
            <div>
              <h3>The Community Cat <span class="practice-arrow" aria-hidden="true">${arrowRight}</span></h3>
              <p>Understanding the animals living alongside us and the possibilities for their care.</p>
            </div>
          </a>
          <a class="practice-card" href="/ripon-dilemma">
            <img src="/assets/food.webp" alt="Community cat feeding and neighborhood stewardship" width="320" height="224" loading="lazy">
            <div>
              <h3>The Ripon Dilemma <span class="practice-arrow" aria-hidden="true">${arrowRight}</span></h3>
              <p>Exploring the complexities of community cat stewardship.</p>
            </div>
          </a>
          <a class="practice-card" href="/community-animal-park">
            <img src="/assets/community-animal-park.jpg" alt="Architectural concept for the Community Animal Park" width="320" height="224" loading="lazy">
            <div>
              <h3>The Community Animal Park <span class="practice-arrow" aria-hidden="true">${arrowRight}</span></h3>
              <p>Reimagining animal care as a shared community purpose.</p>
            </div>
          </a>
          <a class="practice-card" href="/workspace.html#focus/stray-dogs">
            <img src="/assets/dog-after-rescue.jpg" alt="Rescued dog resting peacefully with a caregiver" width="320" height="224" loading="lazy">
            <div>
              <h3>Caring for street dogs <span class="practice-arrow" aria-hidden="true">${arrowRight}</span></h3>
              <p>Using public records, direct observation and technology to develop practical pathways to care.</p>
            </div>
          </a>
        </div>
        <div class="reading">
          <p>We begin where we are, with what is real. Through the work, we discover what further work is needed.</p>
          <p><strong>From surviving existence to embracing its care.</strong></p>
          <div class="actions" style="margin-top:24px"><a class="home-pill-primary" href="/workspace.html">Explore our work in Stockton ${arrowRight}</a></div>
        </div>
      </div>
    </section>
  `;
}

function about() {
  return intro('About', 'How Crossover works in Stockton.', 'Crossover explores the shift from thinking to being and from scarcity to stewardship, grounded in practical local work in Stockton, California.') +
    section('', 'Reality Workspace', '<p>Our local work is organized in Reality Workspace across five authoritative JSON collections in GitHub: <strong>Focus Areas</strong>, <strong>Tasks</strong>, <strong>Calendar</strong>, <strong>Watchlist</strong>, and <strong>Records</strong>.</p>' +
      '<p>Focus areas organize our attention across Community Cats, Stray Dogs, and Pet-Friendly Housing without artificial scores or completion stages. Every task, event, watch item, and record can connect to one or more focus areas.</p>') +
    section('soft-band', 'Tasks and public records', '<p>Tasks track the concrete calls, visits, and record reviews still needed. Records hold the public documents, local reporting, datasets, and firsthand observations behind each claim—along with their limits.</p>' +
      `<p class="source-note">${external(repo, 'Browse the source repository')}</p>`) +
    section('', 'Contact on LinkedIn', `<p>Follow field updates, read notes from Stockton, or get in touch directly on LinkedIn.</p><p class="onward">${external('https://www.linkedin.com/in/jeff-kolyer', 'Connect with us on LinkedIn →')}</p>`);
}

function teachings() {
  return `
    <section class="page-hero">
      <div class="wrap reading">
        <p class="eyebrow">Crossover / Teachings</p>
        <h1>The teachings of Crossover.</h1>
        <p class="lead">An exploration of our disconnection from reality and the possibility of returning to it.</p>
        <div class="teachings-pillars" aria-label="Core themes">
          <span>Awareness</span>
          <span>Face the pain-body</span>
          <span>See divinity</span>
        </div>
      </div>
    </section>

    <section class="section editorial-section">
      <div class="wrap teachings-wrap">
        <p class="eyebrow teachings-group-label">The foundational teachings</p>
        <div class="teachings-grid">
          <a class="teaching-card" href="/crossover/crossover-teachings1.html">
            <img class="teaching-card-thumb" src="/assets/teachings-essay-thumb.webp" alt="A caregiver crouching to offer an open hand to a wary stray dog" width="1200" height="800" loading="lazy">
            <div class="teaching-card-body">
              <div class="teaching-card-kicker">Illustrated essay</div>
              <h2>The Crossover</h2>
              <p class="teaching-card-sub">Awareness, the pain-body and divinity</p>
              <p>The complete illustrated essay on the three teachings.</p>
              <span class="pillar-link">Read the essay ${arrowRight}</span>
            </div>
          </a>

          <a class="teaching-card" href="/crossover/crossover-teachings2.html">
            <img class="teaching-card-thumb" src="/assets/teachings2-stray-dog.jpg" alt="Painterly illustration of a stray dog bolting away in fear from a kneeling caregiver offering an open hand in warm light" width="1200" height="900" loading="lazy">
            <div class="teaching-card-body">
              <div class="teaching-card-kicker">Interactive edition</div>
              <h2>The Crossover</h2>
              <p class="teaching-card-sub">From Unconsciousness to Reality</p>
              <p>An immersive exploration of the three teachings.</p>
              <span class="pillar-link">Open exploration ${arrowRight}</span>
            </div>
          </a>

          <a class="teaching-card" href="/religion/crossover-religion-to-reality.html">
            <img class="teaching-card-thumb" src="/assets/religion-reality-thumb.jpg" alt="A wooden cross silhouetted against mountains and sunrise" width="1200" height="675" loading="lazy">
            <div class="teaching-card-body">
              <div class="teaching-card-kicker">Essay</div>
              <h2>From Religion to Reality</h2>
              <p class="teaching-card-sub">Christ beyond the egoic mind</p>
              <p>The significance of Christ beyond the egoic mind.</p>
              <span class="pillar-link">Read the essay ${arrowRight}</span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <section class="section editorial-section soft-band">
      <div class="wrap teachings-wrap">
        <p class="eyebrow teachings-group-label">Explorations of transformation</p>
        <div class="teachings-grid teachings-grid--two">
          <a class="teaching-card" href="/transformation/">
            <img class="teaching-card-thumb" src="/assets/dog-after-rescue.jpg" alt="A rescued dog resting peacefully on a caregiver's lap" width="1200" height="800" loading="lazy">
            <div class="teaching-card-body">
              <div class="teaching-card-kicker">Visual exploration</div>
              <h2>The Transformation</h2>
              <p class="teaching-card-sub">From disconnection to connection.</p>
              <p>A visual exploration of our unconsciousness, what we escape, and how we transform.</p>
              <span class="pillar-link">Explore the transformation ${arrowRight}</span>
            </div>
          </a>

          <a class="teaching-card" href="/scrooge/">
            <img class="teaching-card-thumb explore-thumb-scrooge" src="/assets/scrooge-thumb.webp" alt="Illustration of Ebenezer Scrooge" width="900" height="900" loading="lazy">
            <div class="teaching-card-body">
              <div class="teaching-card-kicker">Essay &amp; audio</div>
              <h2>The Redemption of Scrooge</h2>
              <p class="teaching-card-sub">From avoidance to care.</p>
              <p>How confronting what we escape can transform us.</p>
              <span class="pillar-link">Explore Scrooge ${arrowRight}</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  `;
}

export const pages = {
  '/': {
    title: 'Home',
    description: 'Where should we spend our time? A down-to-earth exploration of consciousness, post-scarcity technology, and conscious stewardship, grounded in Stockton.',
    render: homePage
  },
  '/crossover': {
    title: 'The Crossover',
    description: 'Crossover is the transition from unconsciously accepting human systems of meaning to recognizing them for what they are: constructs.',
    render: crossover
  },
  '/post-scarcity': {
    title: 'Post-Scarcity',
    description: 'Intelligent machines could increasingly construct homes, cultivate crops, manufacture goods, transport materials and maintain infrastructure with minimal human intervention.',
    render: postScarcity
  },
  '/stewardship': {
    title: 'Stewardship',
    description: 'Technology can free us from much of the labor of survival. Consciousness transforms what we do with that freedom.',
    render: stewardship
  },
  '/teachings': {
    title: 'Teachings',
    description: 'An exploration of our disconnection from reality and the possibility of returning to it.',
    render: teachings
  },
  '/community-animal-park': {
    title: 'The Community Animal Park',
    description: 'A post-scarcity engineering proposal for turning stray-animal response into shared community stewardship.',
    render: communityAnimalPark
  },
  ...Object.fromEntries(Object.entries(articlePages).map(([route, a]) => [route, { title: a.title, description: a.description, render: () => a.html }])),
  '/about': {
    title: 'About',
    description: 'How Crossover works in Stockton: pathways, tasks, evidence, and how to get in touch.',
    render: about
  }
};
