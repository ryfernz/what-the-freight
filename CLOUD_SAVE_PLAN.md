# Cloud Save Plan for Future Version

This v0.2 prototype saves locally in the browser.

For cross-device accounts, the next build can add one of these:

## Option A: Supabase

Good for:

- Email login / passwordless login
- Database-backed player saves
- Row Level Security so each player only accesses their own save
- Free tier for small projects

Possible player data table:

```sql
create table player_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text,
  coins integer default 0,
  xp integer default 0,
  best_stars jsonb default '{}'::jsonb,
  upgrades jsonb default '{}'::jsonb,
  skins jsonb default '{"amber":true}'::jsonb,
  selected_skin text default 'amber',
  updated_at timestamptz default now()
);
```

## Option B: Firebase

Good for:

- Google/email login
- Firestore player saves
- Easy web app setup

## Recommended timing

Add cloud accounts after the core game feel is approved.

Reason: backend setup adds complexity. It is better to first decide whether this 3D warehouse direction is the right game experience.
