import pathways from './data/pathways.json' with { type: 'json' };
import { homePage } from './home.js';
import { communityAnimalPark } from './article-park.js';
import { articlePages } from './generated/articles.js';

const repo = 'https://github.com/jeff-kolyer/crossover-stockton';
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const external = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const intro = (label, title, lead) => `<section class="page-hero"><div class="wrap reading"><p class="eyebrow">${label}</p><h1>${title}</h1><p class="lead">${lead}</p></div></section>`;
const section = (className, title, body) => `<section class="section editorial-section ${className}"><div class="wrap reading"><h2>${title}</h2>${body}</div></section>`;
const onward = (href, label) => `<p class="onward"><a href="${href}">${label} <span aria-hidden="true">→</span></a></p>`;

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
    section('', 'We are the dog.',
      '<p>We recognize the dog’s disconnection from reality. But can we recognize our own?</p>' +
      '<p>We share the same evolutionary inheritance. Yet we build our identities, our enemies, and our entire civilization around the survival impulses of an animal mind.</p>' +
      '<p>The crossover is the realization that we are running on a biological program. It is the shift from unconsciously believing our thoughts to connecting directly with reality.</p>') +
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
    section('soft-band', 'Love your enemies.',
      '<p>When we see the truth of ourselves, we can see the truth of our enemies.</p>' +
      '<p>We recognize in them the same creature, the same unconsciousness, and the same possibility of transformation. We don’t judge them. We see them.</p>' +
      '<p>In the parable of the Prodigal Son, the older brother sees the wrongdoing. The father celebrates the return. Salvation is the return to reality, made possible by confronting and suffering what we have sought to escape.</p>' +
      '<p>When our lost dog finds its way home, we do not resent it for having been lost. We rejoice that it has returned.</p>') +
    section('', 'The fruit.',
      '<p>Caring for the least among us is the natural expression of connection to reality.</p>' +
      '<p>As our need to escape existence diminishes, we discover fulfillment in participating in it and caring for it.</p>' +
      '<p>From surviving existence to embracing its care.</p>' +
      '<div class="actions" style="margin-top:26px"><a class="home-pill-primary" href="/post-scarcity">Continue to Post-scarcity <span aria-hidden="true">→</span></a></div>');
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
    section('', 'Post-scarcity',
      '<p>Post-scarcity describes a theoretical economic state in which goods and services can be produced in great abundance with very little human labor, making them inexpensive or potentially free.</p>') +
    `<section class="section editorial-section soft-band"><div class="wrap"><div class="reading"><h2>The enabling technologies</h2></div><div class="tech-grid">` +
      `<div class="tech-item"><h3>Artificial intelligence</h3><p>AI extends automation into cognitive work. Intelligent systems could increasingly conduct research, develop medicines, design machines and solve complex engineering problems.</p></div>` +
      `<div class="tech-item"><h3>Robotics</h3><p>Autonomous machines could perform much of the physical labor required to sustain civilization, from constructing buildings to maintaining infrastructure.</p></div>` +
      `<div class="tech-item"><h3>Energy</h3><p>Solar power, advanced nuclear technologies, energy storage and potentially nuclear fusion could provide abundant, inexpensive energy to power these systems.</p></div>` +
      `<div class="tech-item"><h3>Manufacturing</h3><p>Automated factories, 3D printing and advanced recycling could make material goods less expensive to produce while reducing waste and resource consumption.</p></div>` +
      `<div class="tech-item"><h3>Food and water</h3><p>Robotic farming, precision agriculture, vertical farming and emerging food production technologies could increase food availability. Desalination and water recycling could expand access to clean water.</p></div>` +
      `<div class="tech-item"><h3>Healthcare</h3><p>AI-assisted diagnostics, biotechnology and automated medical systems could make treatment more accessible, personalized and effective.</p></div>` +
    `</div></div></section>` +
    section('', 'Liberation',
      '<p>Post-scarcity does not mean unlimited resources. It represents the possibility of meeting our needs without spending much of our lives struggling to secure them. Achieving widespread abundance would also depend on how these technologies are deployed and their benefits distributed.</p>' +
      '<p><strong>Technology can free us from much of the labor of survival. Consciousness transforms what we do with that freedom.</strong></p>' +
      '<div class="actions" style="margin-top:26px"><a class="home-pill-primary" href="/stewardship">Explore stewardship <span aria-hidden="true">→</span></a></div>');
}

function stewardship() {
  return intro('Stewardship', 'Care for the whole living system.', 'Helping one animal can affect others. Stewardship means following those effects and changing course when the evidence calls for it.') +
    `<section class="section editorial-section"><div class="wrap reading"><p class="eyebrow">From scarcity to stewardship</p><h2>Where should we spend our time?</h2><p>As AI and robotics take over more of the work required to keep society running, humanity faces a real question: if we don’t have to spend most of our lives just securing survival, what should we live for?</p><p>Crossover explores that shift—from an existence organized mainly around ourselves toward conscious stewardship of the living world. And it begins with something ordinary.</p><p>Something shifts. You notice another living creature, recognize that its life matters on its own terms, and want to help. Immediately, real-world complexity opens up:</p><div class="question-box"><p><strong>What actually happens next?</strong></p><ul class="question-list"><li>Should you feed the animal, or does it belong to a neighbor?</li><li>Is it already receiving care? Will feeding attract more animals?</li><li>What about neighbors, reproduction, disease, and native wildlife?</li></ul></div></div></section>` +
    section('soft-band', 'The cat and the rabbit.', '<p>Food can relieve a cat’s hunger. It can also change where cats gather and how they interact with neighbors and wildlife. A feeding restriction may change people’s behavior without providing care for the cats.</p><p>We need to learn what happens in each place before calling either action a solution.</p><p class="onward"><a href="/community-animal-park">Read the proposal: The Community Animal Park →</a></p>') +
    `<section class="section editorial-section"><div class="wrap"><div class="reading"><p class="eyebrow">Planetary stewardship in miniature</p><h2>The Ripon dilemma</h2><p>In nearby Ripon, California, the City Council voted in November 2026 to restrict feeding stray and feral cats on public property without written authorization.</p></div><div class="video-layout"><div><div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/x7_BDjM662k" title="CBS News Sacramento report on Ripon cat-feeding restrictions" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="caption">CBS News Sacramento report on the Ripon vote (Nov 2026). ${external('https://www.youtube.com/watch?v=x7_BDjM662k', 'Watch on YouTube')} · ${external('https://www.cityofripon.org/392/Meeting-Agendas-Minutes', 'City of Ripon meeting records')}.</p></div><div class="two-col" style="grid-template-columns:1fr;gap:16px"><div class="info-card"><h3>Why residents feed</h3><p>People see hungry animals in front of them and want to prevent suffering. Leaving an animal to starve feels wrong when food is right in the kitchen.</p></div><div class="info-card"><h3>Why others worry</h3><p>Unplanned feeding can concentrate unsterilized cats, increase sanitation and neighborhood friction, spread disease, and put pressure on local wildlife.</p></div><div class="info-card"><h3>What Crossover asks instead</h3><p>We don’t ask you to pick a side. We ask: <strong>what is actually happening, and what system would best care for the cats, the wildlife, and the community?</strong></p><p style="margin-top:12px"><a class="text-link" href="/ripon-dilemma">Read article: The Ripon Dilemma →</a></p><p style="margin-top:8px"><a class="text-link" href="/community-animal-park">Read the proposal: The Community Animal Park →</a></p></div></div></div></div></section>` +
    `<section class="section editorial-section soft-band"><div class="wrap"><figure class="doc-photo"><img src="/assets/stockton.webp" alt="Aerial view of Stockton neighborhoods, trees, and waterways" width="1200" height="630" loading="lazy"><figcaption class="caption">Stockton, California. The image shows shared ground, not a documented animal-care result.</figcaption></figure><div class="reading"><h2>Keep the whole picture in view.</h2><p><strong>The challenge of stewardship</strong> is understanding the needs of the entire living environment, not just the animal or situation immediately in front of us.</p><p>Animal welfare, public health, neighbors, habitat, and biodiversity can pull in different directions. We can observe outcomes, test approaches, and revise them. We also have to be honest about the values involved.</p></div></div></section>` +
    section('', 'Begin where we can check the results.', `<p>The same discipline applies to larger systems—water, soil, climate, and the life that depends on them. In Stockton we can start with specific animals and the actual routes available to care for them.</p>${onward('/work', 'See the Stockton work')}`);
}

function work() {
  const rows = pathways.map(pathway => `<a class="investigation-row" href="/workspace.html#pathways/p/${encodeURIComponent(pathway.id)}"><span class="status">${esc(pathway.stage)}</span><strong>${esc(pathway.title)}</strong><span class="investigation-org">${esc(pathway.org)}</span><span class="investigation-open">Open pathway <span aria-hidden="true">→</span></span></a>`).join('');
  return intro('The Work · Stockton', 'See clearly. Act locally.', 'We observe how care is organized in Stockton, learn from those already doing the work, and discover where we can contribute.') +
    `<section class="section editorial-section soft-band"><div class="wrap"><div class="reading"><h2>Pathways in progress.</h2><p>We explore how care already happens and develop new ways for people and technology to contribute.</p></div><div class="investigation-list">${rows}</div></div></section>` +
    `<section class="section editorial-section"><div class="wrap reading"><h2>Explore the work.</h2><p>Follow our progress, see what we’ve learned, and discover what remains to be done.</p><div class="work-deep-links"><a href="/workspace.html#pathways">Pathways <span aria-hidden="true">→</span></a><a href="/workspace.html#tasks">Tasks <span aria-hidden="true">→</span></a><a href="/workspace.html#evidence">Evidence <span aria-hidden="true">→</span></a></div></div></section>`;
}

function about() {
  return intro('About', 'How Crossover works in Stockton.', 'Crossover explores the shift from scarcity to stewardship, grounded in practical local work. Every pathway, task, and evidence record is kept separate so we never mistake an outreach attempt for care delivered.') +
    section('', 'How pathways work', '<p>A pathway is a specific, practical way someone could make a difference in Stockton. Each pathway carries one of four stages:</p>' +
      '<p><strong>Exploring</strong> — We are checking whether the contribution is needed, practical, and appropriate.</p>' +
      '<p><strong>Blocked</strong> — A verified bottleneck stands in the way of an otherwise promising route.</p>' +
      '<p><strong>Enabling</strong> — Preparatory work—such as reviewing 7,183 public field-call records—that helps clarify what is happening before direct action.</p>' +
      '<p><strong>Established</strong> — Confirmed steps that have been verified firsthand or directly with the organization involved.</p>') +
    section('soft-band', 'Tasks and evidence', '<p>Tasks track the concrete calls, visits, and record reviews still needed. Evidence holds the public documents, local reporting, and firsthand observations behind each claim—along with their limits.</p>' +
      `<p class="source-note">${external(repo, 'Browse the source repository')}</p>`) +
    section('', 'Contact on LinkedIn', `<p>Follow field updates, read notes from Stockton, or get in touch directly on LinkedIn.</p><p class="onward">${external('https://www.linkedin.com/in/jeff-kolyer', 'Connect with us on LinkedIn →')}</p>`);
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
    description: 'Helping one animal can affect others. Stewardship means following those effects and changing course when the evidence calls for it.',
    render: stewardship
  },
  '/community-animal-park': {
    title: 'The Community Animal Park',
    description: 'A post-scarcity engineering proposal for turning stray-animal response into shared community stewardship.',
    render: communityAnimalPark
  },
  ...Object.fromEntries(Object.entries(articlePages).map(([route, a]) => [route, { title: a.title, description: a.description, render: () => a.html }])),
  '/work': {
    title: 'The Work',
    description: 'We observe how care is organized in Stockton, learn from those already doing the work, and discover where we can contribute.',
    render: work
  },
  '/about': {
    title: 'About',
    description: 'How Crossover works in Stockton: pathways, tasks, evidence, and how to get in touch.',
    render: about
  }
};
