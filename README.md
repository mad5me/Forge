# Forge

Forge is a modular, scalable creative ecosystem centered on skill progression, structured feedback, and deliberate weekly publishing.

## Quick Start

```bash
npm install
npm run dev
```

Set environment variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Included Modules

- Authentication (`/api/auth`)
- Slow Posting + Project Lifecycle (`/api/projects`)
- Credibility and Feedback (`/api/feedback`)
- Collaborative Universe (`/api/universe`)
- Studio Autosave (`/api/studio`)
- Admin Moderation (`/api/admin`)

## Data Layer

`db/schema.sql` includes:
- Profiles, skill progression graph nodes
- Immutable projects with publication cooldown
- Structured feedback and credibility claims
- Universe cycles, timeline nodes, and contributions
- Admin audit logs

## Product Surfaces

- Homepage with curated sections (no infinite scroll)
- Dashboard with cooldown + skill tree graph
- Studio shell with auto-save pipeline
- Admin moderation shell
