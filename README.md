# Destroy the Kraken (DTK)

Public-facing studio site and portfolio content for [destroythekraken.com](https://www.destroythekraken.com/).

**This tree is website content only.** Deploy and ops are done with Grok Build (or your chosen host workflow)—not with checklists or helper scripts in this repo.

```text
DTK/
├── site/          # What ships: HTML, CSS, JS, images, public data, downloads
├── LICENSE
├── README.md
├── AGENTS.md
└── .admin/        # Local-only / ignored — not public content (do not curate as “todo later”)
```

## `site/`

| Path | Role |
|------|------|
| `*.html` | Public pages (Home, Services, Lab, Console, About, …) |
| `theme.css`, `css/`, `js/` | Presentation and Console behavior |
| `img/`, `assets/` | Images |
| `data/` | Public JSON for the Console page |
| `hickmedia.sh`, `hickmedia/` | Public installer download artifacts |
| `robots.txt`, `sitemap.xml` | Crawlers |

Projects layout rules: [`../README.md`](../README.md).
