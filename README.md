# Crossover Stockton

*From thinking to being. From scarcity to stewardship.*

Crossover Stockton is an independent civic organization in Stockton, California exploring the shift from evolutionary survival conditioning and scarcity toward conscious stewardship of existence. The public philosophy website lives at `/` (with `/crossover`, `/post-scarcity`, `/stewardship`, `/community-cat`, `/ripon-dilemma`, `/community-animal-park`, `/about`, and `/explore/animal-care/`), and **Reality Workspace** lives at `/workspace.html`.

For the underlying philosophy behind this work, see [PHILOSOPHY.md](PHILOSOPHY.md).

## Reality Workspace

`/workspace.html` is a public, read-only, full-screen operational workspace with a left sidebar (`Overview`, `Tasks`, `Calendar`, `Record Explorer`, and the three Focus Areas), global search, and a mobile drawer/search header:

| Section | Route | Role |
|---|---|---|
| **Overview** | `/workspace.html#overview` | Aggregates focus-area previews, open tasks, calendar, recent activity, curated developments, and the Animal Services Data Explorer. |
| **Focus Areas** | `/workspace.html#focus/<id>` | Three enduring areas (`community-cats`, `stray-dogs`, `pet-friendly-housing`) with stewardship descriptions, featured resources, current focus, and filtered tasks, calendar, developments, and records. |
| **Tasks** | `/workspace.html#tasks` | Open and completed work (`WORK-*`), ordered by due date with undated work clearly indicated. |
| **Calendar** | `/workspace.html#calendar` | Month view and agenda separating confirmed event dates from unscheduled planned activities. |
| **Record Explorer** | `/workspace.html#records` | Searchable, filterable catalog of public records, Crossover articles, proposals, and datasets. |

## Authoritative repository data (`workspace/`)

Five authoritative JSON files in `workspace/` serve as the single source of truth:

- `workspace/focus-areas.json` — `id`, `title`, `description`
- `workspace/tasks.json` — `id`, `title`, `instructions`, `focus_ids`, `status`, `created_at`, `due_at`, `completed_at`, `related_record_ids`, `history`
- `workspace/events.json` — `id`, `title`, `description`, `focus_ids`, `start_at`, `end_at`, `timezone`, `location`, `participation`, `confirmation_status`, `source`, `related_record_ids`
- `workspace/watchlist.json` — `id`, `title`, `description`, `focus_ids`, `latest_development`, `last_checked`, `open_questions`, `related_record_ids`
- `workspace/records.json` — `id`, `title`, `type`, `focus_ids`, `date`, `summary`, `sources`, `limitations`, `attachments`, `related_record_ids`

Markdown articles remain in `src/content/articles/` and datasets/explorers remain in `public/explore/animal-care/`. Build scripts compile `public/data/records.json` and `src/generated/articles.js` as derived artifacts.

## Development

```sh
npm install
npm run dev       # build generated data and start Vite dev server
npm run check:data
npm run build     # validate workspace JSON, build derived artifacts, Vite bundle + prerendered routes
npm run test:ui   # run Playwright UI tests across 9 desktop, tablet, and mobile viewports
```
