export const repo = 'https://github.com/jeff-kolyer/crossover-stockton';

export const statuses = {
  open: 'Open',
  in_progress: 'In progress',
  waiting: 'Waiting',
  done: 'Done'
};

export const confirmationLabels = {
  confirmed: 'Confirmed',
  planned: 'Planned',
  unscheduled: 'To be scheduled'
};

export function prettyDate(s, short = false) {
  if (!s || !/^\d{4}-\d{2}-\d{2}/.test(s)) return 'Undated';
  const v = new Date(s.slice(0, 10) + 'T12:00:00Z');
  if (Number.isNaN(v.valueOf())) return 'Undated';
  return v.toLocaleDateString('en-US', {
    month: short ? 'short' : 'long',
    day: 'numeric',
    ...(short ? {} : { year: 'numeric' }),
    timeZone: 'UTC'
  });
}

export function monthLabel(year, month) {
  const v = new Date(Date.UTC(year, month, 15));
  return v.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function isoDate(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function sortTasksNewestFirst(list) {
  return [...list].sort((a, b) => {
    const aDone = a.status === 'done' ? 1 : 0;
    const bDone = b.status === 'done' ? 1 : 0;
    if (aDone !== bDone) return aDone - bDone;
    return (b.created_at || '').localeCompare(a.created_at || '') || b.id.localeCompare(a.id);
  });
}

export function sortTasksByDueDate(list) {
  return [...list].sort((a, b) => {
    const aDone = a.status === 'done' ? 1 : 0;
    const bDone = b.status === 'done' ? 1 : 0;
    if (aDone !== bDone) return aDone - bDone;
    if (a.due_at && b.due_at) return a.due_at.localeCompare(b.due_at);
    if (a.due_at) return -1;
    if (b.due_at) return 1;
    return (b.created_at || '').localeCompare(a.created_at || '') || a.id.localeCompare(b.id);
  });
}

function shortTypeLabel(type) {
  const t = String(type || 'Record').toLowerCase();
  if (t.includes('article')) return 'Article';
  if (t.includes('explorer') || t.includes('dataset')) return 'Data Explorer';
  if (t.includes('proposal')) return 'Proposal';
  if (t.includes('report')) return 'Report';
  if (t.includes('guidance') || t.includes('service')) return 'Resource';
  if (t.includes('observation')) return 'Field Note';
  return type || 'Record';
}

export function getLatestWorkForFocus(focusId, records, watchlist) {
  const candidates = [];
  for (const r of records) {
    if (!r.focus_ids?.includes(focusId)) continue;
    if (r.type === 'Task') continue;
    const date = r.date || r.checked || '';
    const isFeaturedType = ['Crossover article', 'Dataset & Explorer', 'Proposal', 'Data', 'External reporting', 'Public record'].includes(r.type) || r.id === 'DATA-2026-002' || r.id === 'CARE-2026-002';
    if (!date && !isFeaturedType) continue;
    const href = r.id === 'DATA-2026-002' ? '/explore/animal-care/' : `#records/${encodeURIComponent(r.id)}`;
    candidates.push({
      id: r.id,
      title: r.title,
      typeLabel: shortTypeLabel(r.type),
      date,
      href,
      priority: r.id === 'DATA-2026-002' || r.type === 'Crossover article' || r.type === 'Proposal' ? 1 : 0
    });
  }
  for (const w of watchlist) {
    if (!w.focus_ids?.includes(focusId)) continue;
    candidates.push({
      id: w.id,
      title: w.title,
      typeLabel: 'Development',
      date: w.last_checked || '',
      href: `#watchlist/${encodeURIComponent(w.id)}`,
      priority: 1
    });
  }
  return candidates
    .sort((a, b) => b.date.localeCompare(a.date) || b.priority - a.priority || a.title.localeCompare(b.title))
    .slice(0, 3);
}

export function buildCalendarMonth(year, month, events) {
  const first = new Date(Date.UTC(year, month, 1));
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const prevMonthDays = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const startOffset = (first.getUTCDay() + 6) % 7;
  const cells = [];

  for (let i = startOffset - 1; i >= 0; i--) {
    const d = prevMonthDays - i;
    const prevM = month === 0 ? 11 : month - 1;
    const prevY = month === 0 ? year - 1 : year;
    cells.push({ day: d, iso: isoDate(prevY, prevM, d), outside: true, events: [] });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = isoDate(year, month, d);
    const matching = events.filter(e => {
      if (e.confirmation_status === 'unscheduled' || !e.start_at) return false;
      const start = e.start_at.slice(0, 10);
      const end = (e.end_at || e.start_at).slice(0, 10);
      return iso >= start && iso <= end;
    });
    cells.push({ day: d, iso, outside: false, events: matching });
  }
  let nextDay = 1;
  while (cells.length % 7 !== 0) {
    const nextM = month === 11 ? 0 : month + 1;
    const nextY = month === 11 ? year + 1 : year;
    cells.push({ day: nextDay, iso: isoDate(nextY, nextM, nextDay), outside: true, events: [] });
    nextDay++;
  }
  return cells;
}

export function buildActivityFeed(records, tasks) {
  const items = [];
  for (const r of records) {
    if (!r.date || !/^\d{4}-\d{2}-\d{2}/.test(r.date)) continue;
    if (r.type === 'Task') continue;
    items.push({
      id: `rec-${r.id}`,
      date: r.date.slice(0, 10),
      title: r.title,
      kind: r.type,
      focus_ids: r.focus_ids || [],
      href: `#records/${encodeURIComponent(r.id)}`,
      meta: r.publisher || ''
    });
  }
  for (const t of tasks) {
    for (const h of t.history || []) {
      if (!h.date || !/^\d{4}-\d{2}-\d{2}/.test(h.date)) continue;
      if (h.note === 'Tracked in workspace') continue;
      items.push({
        id: `task-${t.id}-${h.date}-${h.status}`,
        date: h.date.slice(0, 10),
        title: h.status === 'done' ? `${t.title} · completed` : t.title,
        kind: h.status === 'done' ? 'Completed work' : 'Task update',
        focus_ids: t.focus_ids || [],
        href: `#tasks/${encodeURIComponent(t.id)}`,
        meta: h.note || statuses[h.status] || h.status
      });
    }
  }
  return items.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function globalSearchWorkspace(query, { focusAreas, tasks, events, watchlist, records }) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return [];
  const results = [];

  for (const fa of focusAreas) {
    if (`${fa.id} ${fa.title} ${fa.description} ${fa.current_focus || ''}`.toLowerCase().includes(q)) {
      results.push({ kind: 'Focus Area', title: fa.title, meta: 'Focus area', href: `#focus/${encodeURIComponent(fa.id)}`, focus_ids: [fa.id] });
    }
  }
  for (const t of tasks) {
    if (`${t.id} ${t.title} ${t.summary || ''} ${t.instructions || ''}`.toLowerCase().includes(q)) {
      results.push({ kind: 'Task', title: t.title, meta: `${statuses[t.status] || t.status} · ${t.id}`, href: `#tasks/${encodeURIComponent(t.id)}`, focus_ids: t.focus_ids });
    }
  }
  for (const e of events) {
    if (`${e.id} ${e.title} ${e.description || ''} ${e.location || ''}`.toLowerCase().includes(q)) {
      results.push({ kind: 'Calendar', title: e.title, meta: e.start_at ? prettyDate(e.start_at) : 'To be scheduled', href: `#calendar/${encodeURIComponent(e.id)}`, focus_ids: e.focus_ids });
    }
  }
  for (const w of watchlist) {
    if (`${w.id} ${w.title} ${w.description || ''} ${w.latest_development || ''}`.toLowerCase().includes(q)) {
      results.push({ kind: 'Development', title: w.title, meta: `Last checked ${prettyDate(w.last_checked, true)}`, href: `#watchlist/${encodeURIComponent(w.id)}`, focus_ids: w.focus_ids });
    }
  }
  for (const r of records) {
    if (`${r.id} ${r.originalId || ''} ${r.title} ${r.type} ${r.publisher || ''} ${r.summary || ''}`.toLowerCase().includes(q)) {
      results.push({ kind: r.type, title: r.title, meta: `${r.id}${r.date ? ' · ' + prettyDate(r.date, true) : ''}`, href: `#records/${encodeURIComponent(r.id)}`, focus_ids: r.focus_ids });
    }
  }
  return results;
}
