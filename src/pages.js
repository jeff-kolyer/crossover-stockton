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
  return intro('The Awareness of unconsciousness', 'The Crossover', 'Crossover is the transition from unconsciously accepting human systems of meaning to recognizing them for what they are: constructs. It begins with seeing our own disconnection from reality.') +
    `<section class="section editorial-section"><div class="wrap"><div class="video-frame" style="max-width:720px"><iframe src="https://www.youtube-nocookie.com/embed/lY5B7nDihW8" title="Introducing the crossover in everyday terms" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="caption" style="margin-top:12px">This video introduces the crossover in everyday terms. ${external('https://www.youtube.com/watch?v=lY5B7nDihW8', 'Watch on YouTube')} if the embedded player is unavailable.</p></div></section>` +
    section('soft-band', 'A mind built for survival.', '<p>We share an evolutionary inheritance with other animals. A frightened dog runs from the very person trying to help it because past harm and conditioning trained it to expect danger. Through rescue and care, it relearns connection and enters a different state.</p>' +
      '<div class="two-col" style="margin:22px 0;gap:16px">' +
      '<figure style="margin:0"><img src="/assets/dog-before-rescue.jpg" alt="Watercolor illustration of a frightened dog crouching against a wall as a person reaches out a hand" loading="lazy" style="display:block;width:100%;height:auto;border-radius:10px"><figcaption class="caption" style="margin-top:8px">Before rescue · retreating from perceived danger</figcaption></figure>' +
      '<figure style="margin:0"><img src="/assets/dog-after-rescue.jpg" alt="Watercolor illustration of a rescued dog resting peacefully on a caregiver’s lap with a gentle hand on its head" loading="lazy" style="display:block;width:100%;height:auto;border-radius:10px"><figcaption class="caption" style="margin-top:8px">After rescue · discovering trust and connection</figcaption></figure>' +
      '</div>' +
      '<p>Consciousness is not spiritual superiority or special knowledge. <strong>It is the realization that we are the dog:</strong> our behavior is shaped by evolution, and we experience the world through that conditioning. Even our attempts to do good can produce harm we cannot foresee. Our intentions do not transcend our nature.</p><p>What we see as “normal” is legacy—the result of what came before. The crossover begins when we become aware of our inherent disconnection from reality, instead of remaining unconscious of it.</p>') +
    section('', 'Our collective unconsciousness.', '<p>We inherit countries, wealth, status, and identities, and mistake these constructs for reality. Human beings who are fundamentally alike point nuclear weapons at one another because they identify with different countries. We celebrate trillion-dollar corporations while millions of stray and lost animals struggle to survive.</p><p>The authority of leaders mostly depends on telling people that their country is good, their values are right, and the problem lies elsewhere. Repentance points in the opposite direction: it asks us to see our own unconsciousness rather than celebrate our perceived goodness. Rather than guiding us out of our constructs, leadership usually sustains them.</p><blockquote class="question-box" style="margin:20px 0"><p>“What unites us is that we are all wrong. The crossover starts when we notice that together.”</p></blockquote>') +
    section('soft-band', 'Pointers to reality.', '<p>Crossover draws on two guiding works: the Gospels and Eckhart Tolle’s <em>A New Earth</em>. These are not ideologies to be defended, but words pointing to reality—meant to be experienced, not merely believed.</p><p>In Crossover’s reading, full connection with reality is the measure, disconnection is what we need to recognize, and repentance means turning toward what is actually here rather than defending our own perceived goodness.</p>') +
    section('', 'Living the crossover.', `<p>Awareness, rather than a belief in our own goodness, becomes the basis for how we live. When we begin to see through inherited constructs, the practical questions return: where do we spend our time, and what do we care for?</p><p class="source-note">${external(`${repo}/blob/main/PHILOSOPHY.md`, 'Read the full philosophy')}</p>${onward('/post-scarcity', 'What greater capacity could make possible')}`);
}

function postScarcity() {
  return intro('Post-Scarcity', 'Capacity gives us a choice.', 'AI, robotics, and automation may let people produce more with less compulsory labor. What we do with that capacity remains a human decision.') +
    section('', 'A need does not arrive with a budget.', '<p>An injured dog may need transport, surgery, recovery, and a stable home. It cannot pay for any of them. More productive capacity could make care less dependent on a person or animal’s purchasing power.</p><p>That future is not here just because a technology exists. The services have to be available, coordinated, and reliable.</p>') +
    section('soft-band', 'Post-scarcity engineering in practice.', '<p>Records can be easier to search. Volunteers can coordinate. Clinics can spend less time on administration. These are nearer uses for AI and practical software, provided people remain responsible for decisions and outcomes. Robotics may later help with physical work and ecological restoration, and each claim has to be tested where it is used.</p>' +
      '<p>In Stockton and nearby communities, Crossover is exploring how organized care works in practice—distinguishing ongoing investigation and design proposals from demonstrated outcomes:</p>' +
      '<ul class="question-list">' +
      '<li><strong><a href="/ripon-dilemma">The Ripon Dilemma</a>:</strong> Observing how Ripon’s authorized community-cat care is organized, and exploring how better coordination tools might extend caregiver capacity without replacing human responsibility.</li>' +
      '<li><strong>Caring for street dogs (<a href="/work">The Work</a> · <a href="/explore/animal-care/#investigations">Data Explorer</a>):</strong> Coordinating people, resources, public records, and technology around real needs documented in Stockton’s shelter and field-service records.</li>' +
      '<li><strong><a href="/community-animal-park">The Community Animal Park</a>:</strong> A design proposal exploring organized animal care and shared community stewardship enabled by growing capacity.</li>' +
      '</ul>') +
    section('', 'Power needs direction.', '<p>The same tools can widen surveillance, inequality, and conflict. More capability does not choose its own purpose.</p><p>Crossover’s question is where growing capacity should go first—and how we will know whether it reached the living need.</p>') +
    `<section class="section editorial-section soft-band"><div class="wrap"><div class="reading"><h2>Three hopes as machines take on routine work</h2><p>Technology alone doesn’t decide what we live for. As AI and robotics replace more human labor, Crossover is built around three simple hopes:</p></div><div class="hopes-grid"><div class="hope-card"><span class="hope-num">1</span><p>More people will become conscious—less trapped in fear, status, and self-centered stories.</p></div><div class="hope-card"><span class="hope-num">2</span><p>They will have more time to care about reality and the living world around them.</p></div><div class="hope-card"><span class="hope-num">3</span><p>Technology will be able to help them actually deliver that care.</p></div></div><div class="reading" style="margin-top:24px">${onward('/stewardship', 'What stewardship asks of us')}</div></div></section>`;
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
    description: 'AI, robotics, and automation may let people produce more with less compulsory labor. What we do with that capacity remains a human decision.',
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
