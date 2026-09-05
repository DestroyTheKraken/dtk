# AGENTS — DTK

**Scope:** Public-facing website content under `site/` only.

## Do

- Edit pages, styles, scripts, images, and public `data/` that the site serves.
- Keep naming consistent with `~/Projects/README.md`.

## Do not

- Add deploy guides, publish shell scripts, Cloudflare how-tos, or “run this later” runbooks here.
- Treat `.admin/` as part of the product surface (it is local/ignored overflow—not a second project to maintain).
- Put HickMedia / lab infra / VTS field kits in visible DTK folders (those belong under `HOME_LAB` / ignored admin, not the public site tree).

Deployment: use **Grok Build** (or host tooling). Do not invent manual publish docs in this repo.
