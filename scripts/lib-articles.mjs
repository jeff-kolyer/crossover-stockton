import { readdir, readFile } from 'node:fs/promises';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function inlineMd(text) {
  return esc(text)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      const ext = /^https?:\/\//.test(url);
      return `<a href="${esc(url)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error('Article missing YAML frontmatter');
  const meta = {};
  let listKey = null;
  for (const line of m[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    if (/^\s+-\s+/.test(line) && listKey) {
      meta[listKey].push(line.replace(/^\s+-\s+/, '').trim());
      continue;
    }
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, val] = kv;
    if (val === '') { meta[key] = []; listKey = key; }
    else { meta[key] = val.trim(); listKey = null; }
  }
  return { meta, body: m[2].trim() };
}

function renderVideoEmbed(label, url) {
  const m = String(url || '').match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,20})/);
  if (!m) return `<p><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a></p>`;
  const vid = m[1];
  return `<div class="ws-video-wrap"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}" title="${esc(label)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div><p class="ws-video-fallback"><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a></p>`;
}

function renderBlocks(lines) {
  const out = [];
  let i = 0;
  while (i < lines.length) {
    if (!lines[i].trim()) { i++; continue; }
    const videoMatch = lines[i].trim().match(/^::video\[([^\]]+)\]\(([^)]+)\)$/);
    if (videoMatch) {
      out.push(renderVideoEmbed(videoMatch[1].trim(), videoMatch[2].trim()));
      i++;
      continue;
    }
    if (lines[i].startsWith('- ')) {
      const items = [];
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(`<li>${inlineMd(lines[i].slice(2).trim())}</li>`);
        i++;
      }
      out.push(`<ul class="question-list">${items.join('')}</ul>`);
    } else if (lines[i].startsWith('> ')) {
      const quote = [];
      while (i < lines.length && lines[i].startsWith('> ')) {
        quote.push(`<p>${inlineMd(lines[i].slice(2).trim())}</p>`);
        i++;
      }
      out.push(`<blockquote class="question-box">${quote.join('')}</blockquote>`);
    } else {
      const para = [];
      while (i < lines.length && lines[i].trim() && !lines[i].startsWith('- ') && !lines[i].startsWith('> ') && !lines[i].trim().startsWith('::video[')) {
        para.push(lines[i].trim());
        i++;
      }
      out.push(`<p>${inlineMd(para.join(' '))}</p>`);
    }
  }
  return out.join('\n');
}

function renderArticleHtml(meta, body) {
  const sections = [];
  let current = { heading: null, lines: [] };
  for (const line of body.split(/\r?\n/)) {
    if (line.startsWith('## ')) {
      if (current.heading || current.lines.some(l => l.trim())) sections.push(current);
      current = { heading: line.slice(3).trim(), lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  if (current.heading || current.lines.some(l => l.trim())) sections.push(current);

  const hero = `<section class="page-hero"><div class="wrap reading"><p class="eyebrow">${esc(meta.eyebrow)}</p><h1>${esc(meta.title)}</h1><p class="lead">${esc(meta.lead)}</p><p class="caption" style="margin-top:14px">${esc(meta.dateDisplay)} · ${esc(meta.location)}</p></div></section>`;

  const bodyHtml = sections.map((s, idx) => {
    const band = idx % 2 === 1 ? ' soft-band' : '';
    const h2 = s.heading ? `<h2>${esc(s.heading)}</h2>` : '';
    return `<section class="section editorial-section${band}"><div class="wrap reading">${h2}${renderBlocks(s.lines)}</div></section>`;
  }).join('\n');

  const sources = (meta.sources || []).map(s => {
    const [label, url] = s.split('|').map(x => x.trim());
    return `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a></li>`;
  }).join('');
  const onward = (meta.onward || []).map(o => {
    const [label, url] = o.split('|').map(x => x.trim());
    return `<p class="onward"><a href="${esc(url)}">${esc(label)} <span aria-hidden="true">→</span></a></p>`;
  }).join('');
  const footBand = sections.length % 2 === 1 ? ' soft-band' : '';
  const footer = (sources || onward)
    ? `<section class="section editorial-section${footBand}"><div class="wrap reading">${sources ? `<div class="question-box"><p><strong>Sources</strong></p><ul class="question-list">${sources}</ul></div>` : ''}${onward}</div></section>`
    : '';

  const parsedUpdates = (meta.updates || []).map(u => {
    const [date, ...rest] = u.split('|').map(x => x.trim());
    return { date, note: rest.join(' | ') };
  }).filter(u => u.date && u.note);
  const updatesHtml = parsedUpdates.length
    ? `<section class="section editorial-section"><div class="wrap reading"><div class="question-box"><p><strong>Latest updates</strong></p><ul class="question-list">${parsedUpdates.map(u => `<li><strong>${esc(u.date)}</strong> · ${esc(u.note)}</li>`).join('')}</ul></div></div></section>`
    : '';

  return `${hero}\n${updatesHtml}\n${bodyHtml}\n${footer}`;
}

function renderWorkspaceBodyHtml(body) {
  const sections = [];
  let current = { heading: null, lines: [] };
  for (const line of body.split(/\r?\n/)) {
    if (line.startsWith('## ')) {
      if (current.heading || current.lines.some(l => l.trim())) sections.push(current);
      current = { heading: line.slice(3).trim(), lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  if (current.heading || current.lines.some(l => l.trim())) sections.push(current);
  return sections.map(s => {
    const h2 = s.heading ? `<h2>${esc(s.heading)}</h2>` : '';
    return `${h2}${renderBlocks(s.lines)}`;
  }).join('\n');
}

// Workspace date formatting expects ISO calendar dates; editorial dates may be written in full.
function workspaceDate(value) {
  const text = String(value || '').trim();
  if (!text) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const match = text.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (!match) return null;
  const month = ['January','February','March','April','May','June','July','August','September','October','November','December'].findIndex(m => m.toLowerCase() === match[1].toLowerCase()) + 1;
  if (!month) return null;
  const date = new Date(Date.UTC(Number(match[3]), month - 1, Number(match[2])));
  return date.getUTCMonth() === month - 1 ? date.toISOString().slice(0, 10) : null;
}

export async function loadMarkdownArticles(dir = 'src/content/articles') {
  const files = (await readdir(dir)).filter(f => f.endsWith('.md')).sort();
  const pages = {};
  const workspaceArticles = {};
  const records = [];
  for (const file of files) {
    const raw = await readFile(`${dir}/${file}`, 'utf8');
    const { meta, body } = parseFrontmatter(raw);
    const html = renderArticleHtml(meta, body);
    const bodyHtml = renderWorkspaceBodyHtml(body);
    pages[meta.slug] = { title: meta.title, description: meta.lead, html };
    const parsedSources = (meta.sources || []).map(s => {
      const [label, url] = s.split('|').map(x => x.trim());
      return { label, url };
    }).filter(s => s.label && s.url);
    const parsedUpdates = (meta.updates || []).map(u => {
      const [date, ...rest] = u.split('|').map(x => x.trim());
      return { date, note: rest.join(' | ') };
    }).filter(u => u.date && u.note);
    workspaceArticles[meta.id] = {
      id: meta.id,
      slug: meta.slug,
      title: meta.title,
      lead: meta.lead,
      date: meta.date,
      dateDisplay: meta.dateDisplay,
      updated: workspaceDate(meta.updated),
      location: meta.location,
      limits: meta.limits || '',
      sources: parsedSources,
      updates: parsedUpdates.map(update => ({ ...update, date: workspaceDate(update.date) })),
      bodyHtml
    };
    records.push({
      id: meta.id,
      title: meta.title,
      kind: meta.kind || 'Crossover article',
      status: 'Crossover analysis',
      publisher: 'Crossover Stockton',
      date: meta.date,
      checked: meta.date,
      sourceUrl: meta.slug,
      sourceLabel: `Read article: ${meta.title}`,
      summary: meta.summary || meta.lead,
      limits: meta.limits || 'Crossover editorial analysis; not independent agency evidence.',
      artifact: `${meta.kind || 'Crossover article'} (${meta.slug})`,
      rows: [],
      claims: [],
      custody: [`Published ${meta.dateDisplay} at ${meta.slug}.`],
      response: 'Crossover analysis.',
      errata: [],
      tags: String(meta.tags || '').split(',').map(t => t.trim()).filter(Boolean),
      originalId: `MD-${file.replace(/\.md$/, '').toUpperCase()}`
    });
  }
  return { pages, workspaceArticles, records };
}
