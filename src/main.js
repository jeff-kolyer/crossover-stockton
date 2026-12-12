import './tracker.css';
import {
  statuses,
  confirmationLabels,
  prettyDate,
  monthLabel,
  sortTasksNewestFirst,
  sortTasksByDueDate,
  getCuratedWorkForFocus,
  buildCalendarMonth,
  buildActivityFeed,
  globalSearchWorkspace
} from './model.js';
import focusAreas from '../workspace/focus-areas.json';
import tasks from '../workspace/tasks.json';
import events from '../workspace/events.json';
import watchlist from '../workspace/watchlist.json';
import records from '../workspace/records.json';
import { workspaceArticles } from './generated/articles.js';

const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cleanURL = url => {
  if (!url) return '';
  if (url.startsWith('/')) return url;
  try {
    const u = new URL(url);
    return ['https:', 'http:'].includes(u.protocol) ? u.href : '';
  } catch {
    return '';
  }
};

const focusMap = new Map(focusAreas.map(f => [f.id, f]));
const recordMap = new Map(records.map(r => [r.id, r]));
const taskMap = new Map(tasks.map(t => [t.id, t]));
const eventMap = new Map(events.map(e => [e.id, e]));
const watchMap = new Map(watchlist.map(w => [w.id, w]));
const activityFeed = buildActivityFeed(records, tasks);

const TODAY_ISO = '2026-12-10';
let calYear = 2026;
let calMonth = 11;
let taskFilter = 'open';
let taskFocus = 'all';
let taskSort = 'newest';
let taskQuery = '';
let recordTypeFilter = 'all';
let recordFocus = 'all';
let recordQuery = '';
let activityFocus = 'all';
let globalQuery = '';

const icons = {
  focus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>',
  tasks: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  calendar: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>',
  cat: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z"/></svg>',
  dog: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>',
  home: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  chart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
  file: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>',
  chevron: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  arrowLeft: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  arrowRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>'
};

const focusIcons = {
  'community-cats': icons.cat,
  'stray-dogs': icons.dog,
  'pet-friendly-housing': icons.home
};

function closeDrawer() {
  const sb = $('#ws-sidebar');
  const bd = $('#ws-backdrop');
  const btn = $('#ws-menu-btn');
  if (sb) sb.classList.remove('is-open');
  if (bd) bd.hidden = true;
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function openDrawer() {
  const sb = $('#ws-sidebar');
  const bd = $('#ws-backdrop');
  const btn = $('#ws-menu-btn');
  if (sb) sb.classList.add('is-open');
  if (bd) bd.hidden = false;
  if (btn) btn.setAttribute('aria-expanded', 'true');
}

function focusPills(ids = []) {
  if (!ids.length) return '';
  return `<div class="ws-pills">${ids.map(id => {
    const fa = focusMap.get(id);
    if (!fa) return '';
    return `<a class="ws-pill" href="#focus/${encodeURIComponent(id)}">${esc(fa.title)}</a>`;
  }).join('')}</div>`;
}

function relatedRecordsHtml(ids = []) {
  const list = ids.map(id => recordMap.get(id)).filter(Boolean);
  if (!list.length) return '';
  return `
    <div class="ws-detail-block">
      <h3>Related records</h3>
      <div class="ws-list">
        ${list.map(r => `
          <a class="ws-row" href="#records/${encodeURIComponent(r.id)}">
            <div>
              <strong>${esc(r.title)}</strong>
              <span class="ws-meta">${esc(r.id)} · ${esc(r.type)}${r.date ? ' · ' + esc(prettyDate(r.date, true)) : ''}</span>
            </div>
            <span class="ws-row-arrow">${icons.chevron}</span>
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

function renderCalendarWidget(compact = true, filterFocusId = null) {
  const scopedEvents = filterFocusId ? events.filter(e => e.focus_ids.includes(filterFocusId)) : events;
  const cells = buildCalendarMonth(calYear, calMonth, scopedEvents);
  const confirmedInMonth = scopedEvents.filter(e => {
    if (e.confirmation_status === 'unscheduled' || !e.start_at) return false;
    const prefix = `${calYear}-${String(calMonth + 1).padStart(2, '0')}`;
    return e.start_at.startsWith(prefix) || (e.end_at && e.end_at.startsWith(prefix));
  });
  const unscheduled = scopedEvents.filter(e => e.confirmation_status === 'unscheduled');

  return `
    <div class="ws-cal">
      <div class="ws-cal-head">
        <strong>${esc(monthLabel(calYear, calMonth))}</strong>
        <div class="ws-cal-nav">
          <button type="button" class="ws-cal-btn" data-cal="prev" aria-label="Previous month">${icons.arrowLeft}</button>
          <button type="button" class="ws-cal-btn" data-cal="next" aria-label="Next month">${icons.chevron}</button>
        </div>
      </div>
      <div class="ws-cal-grid" role="grid" aria-label="${esc(monthLabel(calYear, calMonth))}">
        ${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<span class="ws-cal-dow">${d}</span>`).join('')}
        ${cells.map(c => {
          const isToday = c.iso === TODAY_ISO;
          const hasEvent = c.events.length > 0;
          const cls = ['ws-cal-day', c.outside ? 'is-outside' : '', isToday ? 'is-today' : '', hasEvent ? 'has-event' : ''].filter(Boolean).join(' ');
          if (hasEvent) {
            const first = c.events[0];
            return `<a class="${cls}" href="#calendar/${encodeURIComponent(first.id)}" title="${esc(first.title)}">${c.day}</a>`;
          }
          return `<span class="${cls}">${c.day}</span>`;
        }).join('')}
      </div>
      ${confirmedInMonth.length ? `
        <div class="ws-cal-sub">
          <span class="ws-sublabel">Confirmed</span>
          ${confirmedInMonth.map(e => `
            <a class="ws-cal-item" href="#calendar/${encodeURIComponent(e.id)}">
              <strong>${esc(e.title)}</strong>
              <span>${esc(prettyDate(e.start_at, true))}${e.end_at && e.end_at !== e.start_at ? '–' + esc(prettyDate(e.end_at, true)) : ''}</span>
            </a>
          `).join('')}
        </div>
      ` : ''}
      ${unscheduled.length ? `
        <div class="ws-cal-sub">
          <span class="ws-sublabel">To be scheduled</span>
          ${(compact ? unscheduled.slice(0, 2) : unscheduled).map(e => `
            <a class="ws-cal-item" href="#calendar/${encodeURIComponent(e.id)}">${esc(e.title)}</a>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function eventBadgeParts(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}/.test(iso)) return { dow: 'TBD', day: '—' };
  const d = new Date(iso.slice(0, 10) + 'T12:00:00Z');
  return {
    dow: d.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }).toUpperCase(),
    day: String(d.getUTCDate())
  };
}

function renderOverview() {
  const openTasks = sortTasksNewestFirst(tasks.filter(t => t.status !== 'done'));
  const recent = activityFeed.slice(0, 5);
  const confirmedUpcoming = [...events.filter(e => e.confirmation_status !== 'unscheduled' && e.start_at)]
    .sort((a, b) => a.start_at.localeCompare(b.start_at));
  const unscheduled = events.filter(e => e.confirmation_status === 'unscheduled');

  return `
    <div class="ws-page-head ws-page-head--split">
      <div>
        <h1>Reality Workspace</h1>
        <p class="ws-subtitle">Operational workspace for Crossover in Stockton, California.</p>
      </div>
      <div class="ws-head-right">
        <div class="ws-head-month"><span class="ws-gold-dot" aria-hidden="true"></span><span>${esc(monthLabel(calYear, calMonth))}</span></div>
        <div class="ws-quick-links" aria-label="Workspace summary">
          <a class="ws-stat-pill" href="#focus/community-cats">${icons.focus || ''}<span>${focusAreas.length} Focus Areas</span></a>
          <a class="ws-stat-pill" href="#tasks">${icons.tasks || ''}<span>${openTasks.length} Open Tasks</span></a>
          <a class="ws-stat-pill" href="#calendar">${icons.calendar || ''}<span>${events.length} Upcoming</span></a>
          <a class="ws-stat-pill" href="#records">${icons.file}<span>${records.length} Records</span></a>
        </div>
      </div>
    </div>

    <section class="ws-section" aria-labelledby="ov-focus-heading">
      <div class="ws-section-head">
        <h2 id="ov-focus-heading">Focus Areas</h2>
      </div>
      <div class="ws-focus-cards">
        ${focusAreas.map(fa => {
          const curated = getCuratedWorkForFocus(fa, records);
          const faOpenCount = tasks.filter(t => t.focus_ids.includes(fa.id) && t.status !== 'done').length;
          const faRecCount = records.filter(r => r.focus_ids.includes(fa.id)).length;
          return `
            <article class="ws-focus-card">
              <a class="ws-focus-img-link" href="#focus/${encodeURIComponent(fa.id)}">
                <img src="${esc(fa.image)}" alt="${esc(fa.image_alt || fa.title)}" width="640" height="360" loading="lazy">
              </a>
              <div class="ws-focus-card-body">
                <h3><a href="#focus/${encodeURIComponent(fa.id)}">${esc(fa.title)}</a></h3>
                <p>${esc(fa.description)}</p>
                <div class="ws-focus-bullets">
                  ${curated.map(item => `
                    <a class="ws-latest-row" href="${esc(item.href)}">
                      <span class="ws-latest-date">${item.date ? esc(prettyDate(item.date, true)) : '—'}</span>
                      <span class="ws-latest-copy">
                        <span class="ws-latest-title">${esc(item.title)}</span>
                        <span class="ws-latest-type"> · ${esc(item.typeLabel)}</span>
                      </span>
                    </a>
                  `).join('')}
                </div>
                <div class="ws-focus-foot">
                  <span>${faOpenCount} open ${faOpenCount === 1 ? 'task' : 'tasks'} · ${faRecCount} records</span>
                  <a href="#focus/${encodeURIComponent(fa.id)}">Open ${icons.arrowRight}</a>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>

    <div class="ws-overview-grid">
      <section class="ws-card" aria-labelledby="ov-tasks-heading">
        <div class="ws-card-head">
          <h2 id="ov-tasks-heading"><a href="#tasks">Open Tasks</a></h2>
          <span class="ws-count ws-count--warm">${openTasks.length} open</span>
        </div>
        <div class="ws-card-body">
          <div class="ws-task-list">
            ${openTasks.slice(0, 4).map(t => `
              <a class="ws-task-item" href="#tasks/${encodeURIComponent(t.id)}">
                <span class="ws-task-check" aria-hidden="true"></span>
                <div class="ws-task-body">
                  <strong>${esc(t.title)}</strong>
                  <span class="ws-meta">${esc(prettyDate(t.created_at, true))} · ${t.focus_ids.map(id => esc(focusMap.get(id)?.title || id)).join(', ')}</span>
                </div>
              </a>
            `).join('')}
          </div>
          <div class="ws-card-foot"><a href="#tasks">View all ${openTasks.length} open tasks ${icons.arrowRight}</a></div>
        </div>
      </section>

      <section class="ws-card" aria-labelledby="ov-cal-heading">
        <div class="ws-card-head">
          <h2 id="ov-cal-heading"><a href="#calendar">Calendar &amp; Upcoming</a></h2>
        </div>
        <div class="ws-card-body">
          ${renderCalendarWidget(true)}
          ${confirmedUpcoming.length ? `
            <div class="ws-cal-sub">
              <span class="ws-sublabel">Next confirmed</span>
              ${confirmedUpcoming.map(e => `
                <a class="ws-cal-highlight" href="#calendar/${encodeURIComponent(e.id)}">
                  <strong>${esc(e.title)}</strong>
                  <span>${esc(prettyDate(e.start_at))}${e.end_at && e.end_at !== e.start_at ? ' – ' + esc(prettyDate(e.end_at)) : ''} · ${esc(e.location)}</span>
                </a>
              `).join('')}
            </div>
          ` : ''}
          <div class="ws-card-foot"><a href="#calendar">Open full calendar ${icons.arrowRight}</a></div>
        </div>
      </section>

      <section class="ws-card" aria-labelledby="ov-act-heading">
        <div class="ws-card-head">
          <h2 id="ov-act-heading"><a href="#activity">Recent Activity</a></h2>
        </div>
        <div class="ws-card-body">
          <div class="ws-timeline">
            ${recent.map(item => `
              <a class="ws-timeline-item" href="${esc(item.href)}">
                <span class="ws-timeline-dot" aria-hidden="true"></span>
                <div class="ws-timeline-body">
                  <strong>${esc(item.title)}</strong>
                  <span class="ws-meta">${esc(prettyDate(item.date, true))} · ${esc(item.kind)}${item.focus_ids.length ? ' · ' + item.focus_ids.map(id => esc(focusMap.get(id)?.title || id)).join(', ') : ''}</span>
                </div>
              </a>
            `).join('')}
          </div>
          <div class="ws-card-foot"><a href="#activity">View all activity ${icons.arrowRight}</a></div>
        </div>
      </section>
    </div>
  `;
}

const featuredThumbs = {
  'PUB-2026-001': '/assets/community-cat.jpg',
  'PUB-2026-003': '/assets/food.webp',
  'PUB-2026-002': '/assets/community-animal-park.jpg',
  'FLD-2026-001': '/images/reports/stockton-animal-services-first-visit.webp',
  'NEWS-2026-011': '/assets/shelter.webp',
  'RESC-2026-009': '/assets/food.webp',
  'GOV-2026-007': '/assets/dog-after-rescue.jpg',
  'CARE-2026-002': '/assets/stockton.webp',
  'EDT-2026-001': '/assets/desk.webp'
};

let navDepth = 0;

function renderFeaturedThumb(r) {
  const src = featuredThumbs[r.id];
  if (src) {
    return `<img class="ws-featured-thumb" src="${esc(src)}" alt="" width="88" height="88" loading="lazy">`;
  }
  return `<div class="ws-featured-icon" aria-hidden="true">${icons.chart}</div>`;
}

function renderFocusAreaPage(focusId) {
  const fa = focusMap.get(focusId);
  if (!fa) return renderOverview();

  const faTasks = sortTasksByDueDate(tasks.filter(t => t.focus_ids.includes(fa.id)));
  const faEvents = events.filter(e => e.focus_ids.includes(fa.id));
  const faWatch = watchlist.filter(w => w.focus_ids.includes(fa.id));
  const faRecords = records.filter(r => r.focus_ids.includes(fa.id));
  const faActivity = activityFeed.filter(a => a.focus_ids.includes(fa.id)).slice(0, 6);
  const featured = (fa.featured_record_ids || []).map(id => recordMap.get(id)).filter(Boolean);

  const faOpenCount = faTasks.filter(t => t.status !== 'done').length;

  return `
    ${backBar('#overview')}
    <div class="ws-fa-hero">
      <div class="ws-fa-hero-copy">
        <span class="ws-sublabel">Focus Area</span>
        <h1>${esc(fa.title)}</h1>
        <p class="ws-fa-desc">${esc(fa.description)}</p>
        <p class="ws-meta" style="margin-top:4px">${faOpenCount} open ${faOpenCount === 1 ? 'task' : 'tasks'} · ${faRecords.length} supporting records</p>
      </div>
      <div class="ws-fa-hero-media">
        <img src="${esc(fa.image)}" alt="${esc(fa.image_alt || fa.title)}" width="640" height="360">
      </div>
    </div>

    <div class="ws-fa-grid">
      <div class="ws-fa-main">
        <section class="ws-card">
          <div class="ws-card-head"><h2>Current Focus</h2></div>
          <div class="ws-card-body">
            ${fa.current_focus ? `<p class="ws-desc">${esc(fa.current_focus)}</p>` : ''}
            ${faWatch.length ? `
              <div class="ws-dev-list">
                <span class="ws-sublabel">Active investigations</span>
                ${faWatch.map(w => `
                  <div class="ws-dev-item">
                    <div class="ws-dev-head">
                      <a href="#watchlist/${encodeURIComponent(w.id)}"><strong>${esc(w.title)}</strong></a>
                      <span class="ws-meta">Checked ${esc(prettyDate(w.last_checked, true))}</span>
                    </div>
                    <p class="ws-desc">${esc(w.latest_development)}</p>
                    ${(w.open_questions || []).length ? `
                      <ul class="ws-history">
                        ${w.open_questions.map(q => `<li>${esc(q)}</li>`).join('')}
                      </ul>
                    ` : ''}
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </section>

        <section class="ws-card">
          <div class="ws-card-head">
            <h2>Tasks &amp; Calendar</h2>
            <a class="ws-head-link" href="#tasks">All tasks ${icons.arrowRight}</a>
          </div>
          <div class="ws-card-body">
            <div class="ws-task-list">
              ${faTasks.map(t => `
                <a class="ws-task-item" href="#tasks/${encodeURIComponent(t.id)}">
                  <span class="ws-task-check" aria-hidden="true"></span>
                  <div class="ws-task-body">
                    <strong>${esc(t.title)}</strong>
                    <span class="ws-meta">${esc(statuses[t.status] || t.status)} · ${t.due_at ? 'Due ' + esc(prettyDate(t.due_at, true)) : 'Undated'}</span>
                  </div>
                </a>
              `).join('')}
            </div>
            ${faEvents.length ? `
              <div class="ws-cal-sub">
                <span class="ws-sublabel">Calendar</span>
                ${faEvents.map(e => `
                  <a class="ws-cal-item" href="#calendar/${encodeURIComponent(e.id)}">
                    <strong>${esc(e.title)}</strong>
                    <span>${e.start_at ? esc(prettyDate(e.start_at)) : 'To be scheduled'} · ${esc(confirmationLabels[e.confirmation_status] || e.confirmation_status)}</span>
                  </a>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </section>

        ${featured.length ? `
          <section class="ws-card">
            <div class="ws-card-head"><h2>Publications &amp; Resources</h2></div>
            <div class="ws-card-body">
              <div class="ws-featured-grid">
                ${featured.map(r => {
                  const href = !workspaceArticles[r.id] && r.link && r.link.startsWith('/') ? r.link : `#records/${encodeURIComponent(r.id)}`;
                  return `
                    <a class="ws-featured-item" href="${esc(href)}">
                      ${renderFeaturedThumb(r)}
                      <div class="ws-featured-copy">
                        <span class="ws-sublabel">${esc(r.type)}</span>
                        <strong>${esc(r.title)}</strong>
                        <p>${esc(r.summary)}</p>
                      </div>
                    </a>
                  `;
                }).join('')}
              </div>
            </div>
          </section>
        ` : ''}
      </div>

      <aside class="ws-fa-side">
        <section class="ws-card">
          <div class="ws-card-head"><h2>Recent Activity</h2></div>
          <div class="ws-card-body">
            <div class="ws-list">
              ${faActivity.map(a => `
                <a class="ws-row" href="${esc(a.href)}">
                  <div>
                    <strong>${esc(a.title)}</strong>
                    <span class="ws-meta">${esc(prettyDate(a.date, true))} · ${esc(a.kind)}</span>
                  </div>
                </a>
              `).join('')}
            </div>
          </div>
        </section>

        <section class="ws-card">
          <div class="ws-card-head">
            <h2>Supporting Records</h2>
            <span class="ws-count">${faRecords.length}</span>
          </div>
          <div class="ws-card-body">
            <div class="ws-list">
              ${faRecords.slice(0, 6).map(r => `
                <a class="ws-row" href="#records/${encodeURIComponent(r.id)}">
                  <div>
                    <strong>${esc(r.title)}</strong>
                    <span class="ws-meta">${esc(r.id)} · ${esc(r.type)}</span>
                  </div>
                  <span class="ws-row-arrow">${icons.chevron}</span>
                </a>
              `).join('')}
            </div>
            <div class="ws-card-foot"><a href="#records">Open Record Explorer ${icons.arrowRight}</a></div>
          </div>
        </section>
      </aside>
    </div>
  `;
}

function backBar(fallbackHref = '#overview') {
  return `<div class="ws-backbar"><button type="button" class="ws-backlink" data-action="back" data-fallback="${esc(fallbackHref)}">${icons.arrowLeft}<span>Back</span></button></div>`;
}

function renderTasksView(taskId) {
  if (taskId) {
    const t = taskMap.get(taskId);
    if (!t) return renderTasksView(null);
    return `
      ${backBar('#tasks')}
      <article class="ws-card ws-detail-card">
        <div class="ws-detail-head">
          <span class="ws-badge ws-badge--${esc(t.status)}">${esc(statuses[t.status] || t.status)}</span>
          <span class="ws-meta">${esc(t.id)} · ${t.due_at ? 'Due ' + esc(prettyDate(t.due_at)) : 'Undated'}</span>
        </div>
        <h1>${esc(t.title)}</h1>
        ${focusPills(t.focus_ids)}
        ${t.summary ? `<p class="ws-lead">${esc(t.summary)}</p>` : ''}
        <div class="ws-detail-block">
          <h3>Instructions</h3>
          <p>${esc(t.instructions)}</p>
        </div>
        <div class="ws-detail-block">
          <h3>History</h3>
          <ul class="ws-history">
            ${(t.history || []).map(h => `<li><strong>${esc(prettyDate(h.date))}</strong> · ${esc(h.note)}</li>`).join('')}
          </ul>
        </div>
        ${relatedRecordsHtml(t.related_record_ids)}
      </article>
    `;
  }

  const openCount = tasks.filter(t => t.status !== 'done').length;
  const doneCount = tasks.filter(t => t.status === 'done').length;
  const baseTasks = taskSort === 'due'
    ? sortTasksByDueDate(tasks)
    : taskSort === 'title'
      ? [...tasks].sort((a, b) => a.title.localeCompare(b.title))
      : sortTasksNewestFirst(tasks);

  const sorted = baseTasks.filter(t => {
    if (taskFilter === 'open' && t.status === 'done') return false;
    if (taskFilter === 'done' && t.status !== 'done') return false;
    if (taskFocus !== 'all' && !t.focus_ids.includes(taskFocus)) return false;
    if (taskQuery) {
      const hay = (t.id + ' ' + t.title + ' ' + t.summary + ' ' + t.instructions).toLowerCase();
      if (!hay.includes(taskQuery.toLowerCase())) return false;
    }
    return true;
  });

  return `
    ${backBar('#overview')}
    <div class="ws-page-head">
      <h1>Tasks</h1>
      <p class="ws-subtitle">${openCount} open · ${doneCount} completed</p>
    </div>
    <div class="ws-toolbar">
      <div class="ws-filter-group" role="group" aria-label="Task status filter">
        <button type="button" class="ws-chip ${taskFilter === 'open' ? 'is-active' : ''}" data-task-filter="open">Open (${openCount})</button>
        <button type="button" class="ws-chip ${taskFilter === 'done' ? 'is-active' : ''}" data-task-filter="done">Done (${doneCount})</button>
        <button type="button" class="ws-chip ${taskFilter === 'all' ? 'is-active' : ''}" data-task-filter="all">All (${tasks.length})</button>
      </div>
      <div class="ws-toolbar-right">
        <select class="ws-select" aria-label="Sort tasks" data-task-sort>
          <option value="newest"${taskSort === 'newest' ? ' selected' : ''}>Newest first</option>
          <option value="due"${taskSort === 'due' ? ' selected' : ''}>Due date</option>
          <option value="title"${taskSort === 'title' ? ' selected' : ''}>Title</option>
        </select>
        <select class="ws-select" aria-label="Filter tasks by focus area" data-task-focus>
          <option value="all"${taskFocus === 'all' ? ' selected' : ''}>All focus areas</option>
          ${focusAreas.map(f => `<option value="${esc(f.id)}"${taskFocus === f.id ? ' selected' : ''}>${esc(f.title)}</option>`).join('')}
        </select>
        <input type="search" class="ws-input" placeholder="Filter tasks…" aria-label="Filter tasks" value="${esc(taskQuery)}" data-task-search>
      </div>
    </div>
    <section class="ws-card">
      <div class="ws-card-body">
        <div class="ws-list">
          ${sorted.length ? sorted.map(t => `
            <a class="ws-row" href="#tasks/${encodeURIComponent(t.id)}">
              <div>
                <strong>${esc(t.title)}</strong>
                <span class="ws-meta">${esc(statuses[t.status] || t.status)} · ${t.due_at ? 'Due ' + esc(prettyDate(t.due_at, true)) : 'Undated'} · ${esc(t.id)}${t.focus_ids.length ? ' · ' + t.focus_ids.map(id => esc(focusMap.get(id)?.title || id)).join(', ') : ''}</span>
              </div>
              <span class="ws-row-arrow">${icons.chevron}</span>
            </a>
          `).join('') : '<p class="ws-empty">No matching tasks.</p>'}
        </div>
      </div>
    </section>
  `;
}

function renderCalendarView(eventId) {
  if (eventId) {
    const e = eventMap.get(eventId);
    if (!e) return renderCalendarView(null);
    return `
      ${backBar('#calendar')}
      <article class="ws-card ws-detail-card">
        <div class="ws-detail-head">
          <span class="ws-badge">${esc(confirmationLabels[e.confirmation_status] || e.confirmation_status)}</span>
          <span class="ws-meta">${esc(e.id)}</span>
        </div>
        <h1>${esc(e.title)}</h1>
        ${focusPills(e.focus_ids)}
        <p class="ws-lead">${esc(e.description)}</p>
        <dl class="ws-kv">
          <dt>Date</dt>
          <dd>${e.start_at ? esc(prettyDate(e.start_at)) + (e.end_at && e.end_at !== e.start_at ? ' – ' + esc(prettyDate(e.end_at)) : '') : 'To be scheduled'}</dd>
          <dt>Location</dt>
          <dd>${esc(e.location || 'Stockton, CA')}</dd>
          <dt>Participation</dt>
          <dd>${esc(e.participation || '—')}</dd>
          ${e.source ? `<dt>Source</dt><dd><a class="text-link" href="${esc(cleanURL(e.source))}" target="_blank" rel="noopener noreferrer">${esc(e.source)}</a></dd>` : ''}
        </dl>
        ${relatedRecordsHtml(e.related_record_ids)}
      </article>
    `;
  }

  const confirmed = events.filter(e => e.confirmation_status !== 'unscheduled');
  const unscheduled = events.filter(e => e.confirmation_status === 'unscheduled');

  return `
    ${backBar('#overview')}
    <div class="ws-page-head">
      <h1>Calendar</h1>
      <p class="ws-subtitle">Confirmed dates are separated from unscheduled planned activities.</p>
    </div>
    <div class="ws-detail-stack">
      <section class="ws-card"><div class="ws-card-body">${renderCalendarWidget(false)}</div></section>
      <section class="ws-card">
        <div class="ws-card-head"><h2>Confirmed &amp; Upcoming (${confirmed.length})</h2></div>
        <div class="ws-card-body">
          <div class="ws-list">
            ${confirmed.map(e => `
              <a class="ws-row" href="#calendar/${encodeURIComponent(e.id)}">
                <div>
                  <strong>${esc(e.title)}</strong>
                  <span class="ws-meta">${esc(prettyDate(e.start_at))}${e.end_at && e.end_at !== e.start_at ? ' – ' + esc(prettyDate(e.end_at)) : ''} · ${esc(e.location)}</span>
                </div>
                <span class="ws-row-arrow">${icons.chevron}</span>
              </a>
            `).join('')}
          </div>
        </div>
      </section>
      <section class="ws-card">
        <div class="ws-card-head"><h2>To be scheduled (${unscheduled.length})</h2></div>
        <div class="ws-card-body">
          <div class="ws-list">
            ${unscheduled.map(e => `
              <a class="ws-row" href="#calendar/${encodeURIComponent(e.id)}">
                <div>
                  <strong>${esc(e.title)}</strong>
                  <span class="ws-meta">${esc(e.description)}</span>
                </div>
                <span class="ws-row-arrow">${icons.chevron}</span>
              </a>
            `).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderActivityView() {
  const filtered = activityFocus === 'all'
    ? activityFeed
    : activityFeed.filter(item => item.focus_ids.includes(activityFocus));

  return `
    ${backBar()}
    <div class="ws-page-head">
      <h1>Recent Activity</h1>
      <p class="ws-subtitle">Chronological log generated from dated records and task history.</p>
    </div>
    <div class="ws-toolbar">
      <div class="ws-toolbar-right">
        <select class="ws-select" aria-label="Filter activity by focus area" data-activity-focus>
          <option value="all"${activityFocus === 'all' ? ' selected' : ''}>All focus areas</option>
          ${focusAreas.map(f => `<option value="${esc(f.id)}"${activityFocus === f.id ? ' selected' : ''}>${esc(f.title)}</option>`).join('')}
        </select>
      </div>
    </div>
    <section class="ws-card">
      <div class="ws-card-body">
        <div class="ws-list">
          ${filtered.map(item => `
            <a class="ws-row" href="${esc(item.href)}">
              <div>
                <strong>${esc(item.title)}</strong>
                <span class="ws-meta">${esc(prettyDate(item.date))} · ${esc(item.kind)}${item.meta ? ' · ' + esc(item.meta) : ''}</span>
              </div>
              <span class="ws-row-arrow">${icons.chevron}</span>
            </a>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderWatchDetail(watchId) {
  const w = watchMap.get(watchId);
  if (!w) return renderOverview();
  return `
    ${backBar('#overview')}
    <article class="ws-card ws-detail-card">
      <div class="ws-detail-head">
        <span class="ws-badge">Curated development · Checked ${esc(prettyDate(w.last_checked))}</span>
        <span class="ws-meta">${esc(w.id)}</span>
      </div>
      <h1>${esc(w.title)}</h1>
      ${focusPills(w.focus_ids)}
      <p class="ws-lead">${esc(w.description)}</p>
      <div class="ws-detail-block">
        <h3>Latest known development</h3>
        <p>${esc(w.latest_development)}</p>
      </div>
      ${(w.open_questions || []).length ? `
        <div class="ws-detail-block">
          <h3>Open questions</h3>
          <ul class="ws-history">
            ${w.open_questions.map(q => `<li>${esc(q)}</li>`).join('')}
          </ul>
        </div>
      ` : ''}
      ${relatedRecordsHtml(w.related_record_ids)}
    </article>
  `;
}

function renderRecordsView(recordId) {
  if (recordId) {
    const r = recordMap.get(recordId);
    if (!r) return renderRecordsView(null);
    const art = workspaceArticles[r.id];
    if (art) {
      const sources = (art.sources && art.sources.length) ? art.sources : (r.sources || []);
      const limits = art.limits || r.limitations || '';
      const relatedTasks = sortTasksByDueDate(
        tasks.filter(t => (t.related_record_ids || []).includes(r.id) || (t.status !== 'done' && t.focus_ids.some(f => r.focus_ids.includes(f))))
      ).slice(0, 4);
      return `
        <div class="ws-article-shell">
          ${backBar('#records')}
          <article class="ws-card ws-detail-card ws-article-card">
            <div class="ws-detail-head">
              <span class="ws-badge">${esc(r.type)}</span>
              <div class="ws-article-actions">
                <span class="ws-meta">${esc(r.id)}</span>
                ${r.link ? `<a class="ws-public-link" href="${esc(cleanURL(r.link))}" target="_blank" rel="noopener noreferrer">View on public site ↗</a>` : ''}
              </div>
            </div>
            <h1>${esc(art.title)}</h1>
            <p class="ws-lead">${esc(art.lead)}</p>
            <p class="ws-meta" style="margin-bottom:12px">Published ${esc(art.dateDisplay || r.dateDisplay || '')}${art.updated || r.checked ? ' · Last updated ' + esc(prettyDate(art.updated || r.checked)) : ''}${art.location ? ' · ' + esc(art.location) : ''}</p>
            ${focusPills(r.focus_ids)}
            ${(art.updates || []).length ? `
              <div class="ws-updates-box">
                <span class="ws-sublabel">Latest updates</span>
                <ul class="ws-history">
                  ${art.updates.map(u => `<li><strong>${esc(prettyDate(u.date))}</strong> · ${esc(u.note)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
            <div class="ws-article-body">${art.bodyHtml}</div>
            ${sources.length ? `
              <div class="ws-detail-block">
                <h3>Sources</h3>
                <ul class="ws-history">
                  ${sources.map(s => `<li><a class="text-link" href="${esc(cleanURL(s.url))}"${s.url.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(s.label)}</a></li>`).join('')}
                </ul>
              </div>
            ` : ''}
            ${limits ? `<div class="ws-detail-block"><h3>Limitations</h3><p>${esc(limits)}</p></div>` : ''}
            ${relatedTasks.length ? `
              <div class="ws-detail-block">
                <h3>Related tasks</h3>
                <div class="ws-list">
                  ${relatedTasks.map(t => `
                    <a class="ws-row" href="#tasks/${encodeURIComponent(t.id)}">
                      <div>
                        <strong>${esc(t.title)}</strong>
                        <span class="ws-meta">${esc(statuses[t.status] || t.status)} · ${esc(t.id)}</span>
                      </div>
                      <span class="ws-row-arrow">${icons.chevron}</span>
                    </a>
                  `).join('')}
                </div>
              </div>
            ` : ''}
            ${relatedRecordsHtml(r.related_record_ids)}
          </article>
        </div>
      `;
    }
    if (r.sections && r.sections.length) {
      const sources = r.sources || [];
      return `
        <div class="ws-article-shell">
          ${backBar('#records')}
          <article class="ws-card ws-detail-card ws-article-card">
            <div class="ws-detail-head">
              <span class="ws-badge">${esc(r.type)}</span>
              <span class="ws-meta">${esc(r.id)}${r.originalId ? ' · ' + esc(r.originalId) : ''}</span>
            </div>
            <h1>${esc(r.title)}</h1>
            ${r.summary ? `<p class="ws-lead">${esc(r.summary)}</p>` : ''}
            <p class="ws-meta" style="margin-bottom:12px">${esc(r.publisher || 'Crossover Stockton')}${r.dateDisplay ? ' · ' + esc(r.dateDisplay) : ''}${r.location ? ' · ' + esc(r.location) : ''}</p>
            ${focusPills(r.focus_ids)}
            ${r.map_url ? `<p style="margin:0 0 14px"><a class="text-link" href="${esc(cleanURL(r.map_url))}" target="_blank" rel="noopener noreferrer">View location on Google Maps ↗</a></p>` : ''}
            ${r.image ? `
              <figure class="ws-figure">
                <img src="${esc(r.image)}" alt="${esc(r.image_alt || r.title)}" width="960" height="540" loading="lazy">
                ${r.image_caption ? `<figcaption>${esc(r.image_caption)}</figcaption>` : ''}
              </figure>
            ` : ''}
            <div class="ws-article-body">
              ${r.sections.map(s => `
                <h2>${esc(s.title)}</h2>
                ${String(s.body || '').split(/\n\n+/).map(p => `<p>${esc(p.trim())}</p>`).join('')}
              `).join('')}
              ${(r.visit_notes || []).length ? `
                <h2>Visitor information</h2>
                <div class="ws-visit-notes">
                  ${r.visit_notes.map(n => `
                    <div class="ws-visit-note">
                      <strong>${esc(n.title)}</strong>
                      <p>${esc(n.body)}</p>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>
            ${sources.length ? `
              <div class="ws-detail-block">
                <h3>Sources</h3>
                <ul class="ws-history">
                  ${sources.map(s => `<li><a class="text-link" href="${esc(cleanURL(s.url))}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`).join('')}
                </ul>
              </div>
            ` : ''}
            ${r.limitations ? `<div class="ws-detail-block"><h3>Limitations</h3><p>${esc(r.limitations)}</p></div>` : ''}
            ${relatedRecordsHtml(r.related_record_ids)}
          </article>
        </div>
      `;
    }
    return `
      ${backBar('#records')}
      <article class="ws-card ws-detail-card">
        <div class="ws-detail-head">
          <span class="ws-badge">${esc(r.type)}</span>
          <span class="ws-meta">${esc(r.id)}${r.originalId ? ' · ' + esc(r.originalId) : ''}</span>
        </div>
        <h1>${esc(r.title)}</h1>
        ${focusPills(r.focus_ids)}
        <p class="ws-meta" style="margin-bottom:14px">${esc(r.publisher || 'Crossover Stockton')}${r.dateDisplay ? ' · ' + esc(r.dateDisplay) : ''}${r.checked ? ' · Checked ' + esc(prettyDate(r.checked)) : ''}</p>
        ${r.summary ? `<p class="ws-lead">${esc(r.summary)}</p>` : ''}
        ${r.videoId && /^[A-Za-z0-9_-]{6,20}$/.test(r.videoId) ? `
          <div class="ws-video-wrap">
            <iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(r.videoId)}" title="${esc(r.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
          </div>
        ` : ''}
        ${r.content ? `<div class="ws-detail-block"><h3>Notes</h3><p>${esc(r.content)}</p></div>` : ''}
        ${(r.attachments || []).length || r.link ? `
          <div class="ws-detail-block">
            <h3>Open resource</h3>
            <div class="ws-pills">
              ${(r.attachments || []).map(a => `<a class="ws-pill ws-pill--action" href="${esc(cleanURL(a.url))}"${a.url.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(a.label)} ↗</a>`).join('')}
              ${r.link && !(r.attachments || []).some(a => a.url === r.link) ? `<a class="ws-pill ws-pill--action" href="${esc(cleanURL(r.link))}"${r.link.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>Open source ↗</a>` : ''}
            </div>
          </div>
        ` : ''}
        ${(r.rows || []).length ? `
          <div class="ws-detail-block">
            <h3>Recorded figures</h3>
            <dl class="ws-kv">
              ${r.rows.map(row => `<dt>${esc(row.label)}</dt><dd>${esc(row.value)} ${esc(row.unit || '')}${row.note ? ' · ' + esc(row.note) : ''}</dd>`).join('')}
            </dl>
          </div>
        ` : ''}
        ${r.limitations ? `<div class="ws-detail-block"><h3>Limitations</h3><p>${esc(r.limitations)}</p></div>` : ''}
        ${(r.sources || []).length ? `
          <div class="ws-detail-block">
            <h3>Sources</h3>
            <ul class="ws-history">
              ${r.sources.map(s => `<li><a class="text-link" href="${esc(cleanURL(s.url))}"${s.url.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(s.label)}</a></li>`).join('')}
            </ul>
          </div>
        ` : ''}
        ${(r.custody || []).length ? `
          <div class="ws-detail-block">
            <h3>Provenance &amp; custody</h3>
            <ul class="ws-history">${r.custody.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
          </div>
        ` : ''}
        ${relatedRecordsHtml(r.related_record_ids)}
      </article>
    `;
  }

  const types = Array.from(new Set(records.map(r => r.type))).sort();
  const filtered = records.filter(r => {
    if (recordTypeFilter !== 'all' && r.type !== recordTypeFilter) return false;
    if (recordFocus !== 'all' && !r.focus_ids.includes(recordFocus)) return false;
    if (recordQuery) {
      const hay = (r.id + ' ' + r.title + ' ' + r.summary + ' ' + r.publisher + ' ' + r.type).toLowerCase();
      if (!hay.includes(recordQuery.toLowerCase())) return false;
    }
    return true;
  });

  return `
    ${backBar('#overview')}
    <div class="ws-page-head">
      <h1>Record Explorer</h1>
      <p class="ws-subtitle">Browse and filter ${records.length} public records, articles, proposals, and datasets.</p>
    </div>
    <div class="ws-toolbar">
      <div class="ws-toolbar-right">
        <select class="ws-select" aria-label="Filter records by type" data-record-type>
          <option value="all"${recordTypeFilter === 'all' ? ' selected' : ''}>All types (${records.length})</option>
          ${types.map(t => `<option value="${esc(t)}"${recordTypeFilter === t ? ' selected' : ''}>${esc(t)}</option>`).join('')}
        </select>
        <select class="ws-select" aria-label="Filter records by focus area" data-record-focus>
          <option value="all"${recordFocus === 'all' ? ' selected' : ''}>All focus areas</option>
          ${focusAreas.map(f => `<option value="${esc(f.id)}"${recordFocus === f.id ? ' selected' : ''}>${esc(f.title)}</option>`).join('')}
        </select>
        <input type="search" class="ws-input" placeholder="Filter records…" aria-label="Filter records" value="${esc(recordQuery)}" data-record-search>
      </div>
    </div>
    <section class="ws-card">
      <div class="ws-card-body">
        <div class="ws-list">
          ${filtered.length ? filtered.map(r => `
            <a class="ws-row" href="#records/${encodeURIComponent(r.id)}">
              <div>
                <strong>${esc(r.title)}</strong>
                <span class="ws-meta">${esc(r.id)} · ${esc(r.type)} · ${esc(r.publisher || 'Crossover')}${r.date ? ' · ' + esc(prettyDate(r.date, true)) : ''}</span>
              </div>
              <span class="ws-row-arrow">${icons.chevron}</span>
            </a>
          `).join('') : '<p class="ws-empty">No matching records.</p>'}
        </div>
      </div>
    </section>
  `;
}

function renderSearchView() {
  const results = globalSearchWorkspace(globalQuery, { focusAreas, tasks, events, watchlist, records });
  return `
    ${backBar()}
    <div class="ws-page-head">
      <h1>Search results</h1>
      <p class="ws-subtitle">${globalQuery ? `${results.length} matches for “${esc(globalQuery)}” across focus areas, tasks, calendar, developments, and records.` : 'Type in the search box to search across the entire Reality Workspace.'}</p>
    </div>
    <section class="ws-card">
      <div class="ws-card-body">
        <div class="ws-list">
          ${results.length ? results.map(item => `
            <a class="ws-row" href="${esc(item.href)}">
              <div>
                <strong>${esc(item.title)}</strong>
                <span class="ws-meta">${esc(item.kind)} · ${esc(item.meta)}</span>
              </div>
              <span class="ws-row-arrow">${icons.chevron}</span>
            </a>
          `).join('') : '<p class="ws-empty">No matching items found.</p>'}
        </div>
      </div>
    </section>
  `;
}

function parseHash() {
  const raw = location.hash.replace(/^#/, '').trim();
  if (!raw) return { section: 'overview', id: null };
  const parts = raw.split('/').filter(Boolean).map(p => {
    try { return decodeURIComponent(p); } catch { return p; }
  });
  const head = parts[0];
  if (head === 'help' || head === 'pathways' || head === 'dashboard') return { section: 'overview', id: null };
  if (head === 'evidence' || head === 'evidence-room') {
    if (parts[1] === 'r' && parts[2]) return { section: 'records', id: parts[2] };
    return { section: 'records', id: null };
  }
  if (head === 'tasks' && parts[1] === 't' && parts[2]) return { section: 'tasks', id: parts[2] };

  if (['overview', 'focus', 'tasks', 'calendar', 'activity', 'watchlist', 'records', 'search'].includes(head)) {
    return { section: head, id: parts[1] || null };
  }
  return { section: 'overview', id: null };
}

function updateActiveNav(section, id) {
  const target = section === 'focus' && id ? `focus:${id}` : section;
  document.querySelectorAll('#ws-nav .ws-nav-item').forEach(el => {
    if (el.dataset.nav === target) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
  const bTarget = ['overview', 'tasks', 'calendar', 'records'].includes(section) ? section : 'more';
  document.querySelectorAll('#ws-bottom-nav .ws-bottom-item').forEach(el => {
    if (el.dataset.bnav === bTarget) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
  const tc = $('#nav-tasks-count');
  const cc = $('#nav-cal-count');
  if (tc) tc.textContent = String(tasks.filter(t => t.status !== 'done').length);
  if (cc) cc.textContent = String(events.length);
}

function render() {
  const { section, id } = parseHash();
  const page = $('#page');
  const titles = {
    overview: 'Reality Workspace · Crossover',
    focus: (id && focusMap.get(id) ? focusMap.get(id).title : 'Focus Area') + ' · Reality Workspace',
    tasks: 'Tasks · Reality Workspace',
    calendar: 'Calendar · Reality Workspace',
    activity: 'Recent Activity · Reality Workspace',
    watchlist: 'Development · Reality Workspace',
    records: 'Record Explorer · Reality Workspace',
    search: 'Search · Reality Workspace'
  };
  document.title = titles[section] || titles.overview;
  updateActiveNav(section, id);

  if (section === 'focus') page.innerHTML = renderFocusAreaPage(id);
  else if (section === 'tasks') page.innerHTML = renderTasksView(id);
  else if (section === 'calendar') page.innerHTML = renderCalendarView(id);
  else if (section === 'activity') page.innerHTML = renderActivityView();
  else if (section === 'watchlist') page.innerHTML = renderWatchDetail(id);
  else if (section === 'records') page.innerHTML = renderRecordsView(id);
  else if (section === 'search') page.innerHTML = renderSearchView();
  else page.innerHTML = renderOverview();
}

function triggerGlobalSearch(value) {
  globalQuery = value;
  if (location.hash !== '#search') {
    location.hash = '#search';
  } else {
    render();
  }
}

document.addEventListener('click', event => {
  const backBtn = event.target.closest('[data-action="back"]');
  if (backBtn) {
    if (navDepth > 0) {
      history.back();
    } else {
      location.hash = backBtn.dataset.fallback || '#overview';
    }
    return;
  }
  if (event.target.closest('#ws-menu-btn') || event.target.closest('#ws-more-btn')) {
    const sb = $('#ws-sidebar');
    if (sb?.classList.contains('is-open')) closeDrawer();
    else openDrawer();
    return;
  }
  if (event.target.closest('#ws-backdrop')) {
    closeDrawer();
    return;
  }
  if (event.target.closest('#ws-nav a')) {
    closeDrawer();
  }
  if (event.target.closest('#ws-mobile-search-btn')) {
    const ov = $('#ws-search-overlay');
    const inp = $('#ws-mobile-search-input');
    if (ov) ov.hidden = false;
    if (inp) {
      inp.value = globalQuery;
      inp.focus();
    }
    return;
  }
  if (event.target.closest('#ws-search-close')) {
    const ov = $('#ws-search-overlay');
    if (ov) ov.hidden = true;
    return;
  }
  const calBtn = event.target.closest('[data-cal]');
  if (calBtn) {
    if (calBtn.dataset.cal === 'prev') {
      calMonth--;
      if (calMonth < 0) { calMonth = 11; calYear--; }
    } else {
      calMonth++;
      if (calMonth > 11) { calMonth = 0; calYear++; }
    }
    render();
    return;
  }
  const taskFilterBtn = event.target.closest('[data-task-filter]');
  if (taskFilterBtn) {
    taskFilter = taskFilterBtn.dataset.taskFilter;
    render();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeDrawer();
    const ov = $('#ws-search-overlay');
    if (ov && !ov.hidden) ov.hidden = true;
  }
});

document.addEventListener('change', event => {
  const t = event.target;
  if (t.matches('[data-task-sort]')) { taskSort = t.value; render(); }
  else if (t.matches('[data-task-focus]')) { taskFocus = t.value; render(); }
  else if (t.matches('[data-record-type]')) { recordTypeFilter = t.value; render(); }
  else if (t.matches('[data-record-focus]')) { recordFocus = t.value; render(); }
  else if (t.matches('[data-activity-focus]')) { activityFocus = t.value; render(); }
});

document.addEventListener('input', event => {
  const t = event.target;
  if (t.id === 'ws-global-search' || t.id === 'ws-mobile-search-input') {
    const other = t.id === 'ws-global-search' ? $('#ws-mobile-search-input') : $('#ws-global-search');
    if (other) other.value = t.value;
    triggerGlobalSearch(t.value);
    return;
  }
  if (t.matches('[data-task-search]')) {
    taskQuery = t.value;
    const pos = t.selectionStart;
    render();
    const next = $('[data-task-search]');
    if (next) { next.focus(); next.setSelectionRange(pos, pos); }
  } else if (t.matches('[data-record-search]')) {
    recordQuery = t.value;
    const pos = t.selectionStart;
    render();
    const next = $('[data-record-search]');
    if (next) { next.focus(); next.setSelectionRange(pos, pos); }
  }
});

window.addEventListener('hashchange', () => {
  navDepth++;
  closeDrawer();
  render();
  window.scrollTo(0, 0);
});

render();
