# Carbon Credit Workshop

Standalone workshop site for Carbon Credit Workshop.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Registration storage

Registrations are saved in a database before payment starts.

- If `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set, the server writes to the dedicated Carbon Credit Workshop Supabase project.
- Otherwise the server writes to the local SQLite database at `data/workshop.sqlite`.

A dedicated cloud Supabase project could not be created from this environment because the connected organization is already at its free-project limit. The SQL for that project is in `supabase/migrations/`.

Story watch counts use the same storage. Apply `supabase/migrations/20261231100000_story_views.sql` when Supabase is configured. A watch is counted after a story has played for a few seconds. Each story can be shared with a link that opens that card.

## Payment

Set a workshop fee in `lib/workshop.ts` and add Razorpay keys to `.env.local`. If the fee or payment keys are missing, the registration is still saved and the site shows that payment is not configured yet.

Never put `RAZORPAY_KEY_SECRET` or `SUPABASE_SERVICE_ROLE_KEY` in frontend code.

## Contact

The site currently uses the placeholder address `hello@carboncreditworkshop.example`.
