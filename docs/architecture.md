# Forge Architecture Blueprint

## Platform Stack
- **Frontend:** Next.js App Router + TypeScript.
- **Backend:** Next.js API routes organized by bounded modules, backed by Supabase/PostgreSQL.
- **Storage:** Supabase Storage / S3-compatible object storage for validated media.
- **Realtime:** Supabase Realtime broadcast channels for editor auto-save and collaborative state.
- **Rendering:** WebGL-ready editor surface and graph/canvas components.
- **Hosting:** Vercel + edge caching + CDN media delivery.

## Module Boundaries
Each module is decoupled and reachable through explicit route surfaces:
- `/api/auth`: Email/OAuth/guest entry.
- `/api/projects`: Drafting + lock/publish lifecycle + cooldown enforcement.
- `/api/feedback`: Structured credibility reviews.
- `/api/universe`: Weekly cycle retrieval and contribution ingestion.
- `/api/studio`: High-frequency auto-save endpoint.
- `/api/admin`: Moderation and privileged operations.

## Scalability and Concurrency
- Stateless route handlers suitable for horizontal scaling on Vercel.
- Database indexes on key read/write paths (`projects(user_id,status,published_at)`).
- Aggressive route-level rate limiting in security middleware.
- Immutable publication model (`immutable_hash`, lock/publish states).

## Core Philosophy Enforcement
- No follower entity is modeled in schema.
- Slow posting enforced by 7-day cooldown derived from latest `published_at`.
- Feedback is structured and evidence-backed through normalized `feedback_entries`.
- Homepage is curated sections (no infinite feed API provided).

## Future Production Extensions
- Add background worker queue for media scanning/transcoding.
- Add Redis-backed distributed rate limiter.
- Add per-tenant analytics and SLO dashboards.
- Move studio state to CRDT for multi-user collaborative editing sessions.
