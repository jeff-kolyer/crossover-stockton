import { readFile } from 'node:fs/promises';

const readJson = async (path) => JSON.parse(await readFile(path, 'utf8'));

const focusAreas = await readJson('workspace/focus-areas.json');
const tasks = await readJson('workspace/tasks.json');
const events = await readJson('workspace/events.json');
const watchlist = await readJson('workspace/watchlist.json');
const records = await readJson('workspace/records.json');

const errors = [];

// Validate focus-areas.json (no status, progress, confidence, or completion criteria)
const focusIds = new Set();
for (const fa of focusAreas) {
  if (!fa.id || !fa.title || !fa.description) errors.push(`focus-area missing fields: ${fa.id}`);
  if (focusIds.has(fa.id)) errors.push(`duplicate focus-area id: ${fa.id}`);
  focusIds.add(fa.id);
  for (const forbidden of ['status', 'progress', 'confidence', 'stage', 'score']) {
    if (Object.hasOwn(fa, forbidden)) errors.push(`focus-area ${fa.id} must not have ${forbidden}`);
  }
}

// Validate records.json
const recordIds = new Set();
for (const r of records) {
  if (!r.id || !r.title || !r.type) errors.push(`record missing required fields: ${r.id}`);
  if (recordIds.has(r.id)) errors.push(`duplicate record id: ${r.id}`);
  recordIds.add(r.id);
  if (!Array.isArray(r.focus_ids) || r.focus_ids.length === 0) errors.push(`record ${r.id} missing focus_ids`);
  for (const fid of r.focus_ids ?? []) {
    if (!focusIds.has(fid)) errors.push(`record ${r.id} references unknown focus_id ${fid}`);
  }
}
for (const r of records) {
  for (const rel of r.related_record_ids ?? []) {
    if (!recordIds.has(rel)) errors.push(`record ${r.id} references unknown related_record_id ${rel}`);
  }
}
for (const fa of focusAreas) {
  for (const fid of fa.featured_record_ids ?? []) {
    if (!recordIds.has(fid)) errors.push(`focus-area ${fa.id} references unknown featured_record_id ${fid}`);
  }
}

// Validate tasks.json
const validStatuses = new Set(['open', 'in_progress', 'waiting', 'done']);
const taskIds = new Set();
for (const t of tasks) {
  if (!t.id || !t.title || !t.instructions) errors.push(`task missing required fields: ${t.id}`);
  if (taskIds.has(t.id)) errors.push(`duplicate task id: ${t.id}`);
  taskIds.add(t.id);
  if (!validStatuses.has(t.status)) errors.push(`task ${t.id} invalid status ${t.status}`);
  if (!Array.isArray(t.focus_ids) || t.focus_ids.length === 0) errors.push(`task ${t.id} missing focus_ids`);
  for (const fid of t.focus_ids ?? []) {
    if (!focusIds.has(fid)) errors.push(`task ${t.id} references unknown focus_id ${fid}`);
  }
  for (const rel of t.related_record_ids ?? []) {
    if (!recordIds.has(rel)) errors.push(`task ${t.id} references unknown related_record_id ${rel}`);
  }
  if (!Array.isArray(t.history) || t.history.length === 0) errors.push(`task ${t.id} missing history`);
}

// Validate events.json
const validConfirmations = new Set(['confirmed', 'planned', 'unscheduled']);
const eventIds = new Set();
for (const e of events) {
  if (!e.id || !e.title) errors.push(`event missing required fields: ${e.id}`);
  if (eventIds.has(e.id)) errors.push(`duplicate event id: ${e.id}`);
  eventIds.add(e.id);
  if (!validConfirmations.has(e.confirmation_status)) errors.push(`event ${e.id} invalid confirmation_status ${e.confirmation_status}`);
  if (e.confirmation_status === 'unscheduled' && (e.start_at || e.end_at)) {
    errors.push(`event ${e.id} is unscheduled and must not have start_at/end_at`);
  }
  for (const fid of e.focus_ids ?? []) {
    if (!focusIds.has(fid)) errors.push(`event ${e.id} references unknown focus_id ${fid}`);
  }
  for (const rel of e.related_record_ids ?? []) {
    if (!recordIds.has(rel)) errors.push(`event ${e.id} references unknown related_record_id ${rel}`);
  }
}

// Validate watchlist.json
const watchIds = new Set();
for (const w of watchlist) {
  if (!w.id || !w.title || !w.latest_development) errors.push(`watch item missing required fields: ${w.id}`);
  if (watchIds.has(w.id)) errors.push(`duplicate watch item id: ${w.id}`);
  watchIds.add(w.id);
  for (const fid of w.focus_ids ?? []) {
    if (!focusIds.has(fid)) errors.push(`watch item ${w.id} references unknown focus_id ${fid}`);
  }
  for (const rel of w.related_record_ids ?? []) {
    if (!recordIds.has(rel)) errors.push(`watch item ${w.id} references unknown related_record_id ${rel}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`Workspace check passed: ${focusAreas.length} focus areas, ${tasks.length} tasks, ${events.length} events, ${watchlist.length} watch items, ${records.length} records.`);
