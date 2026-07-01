# ICT Department — Task & Support Manager

React + Tailwind + **Supabase** (free cloud database) diye banano. Ekhon data shob browser/device-e **shared/synced** thake — kew ekta entry dile, onno sobai live update dekhbe (realtime sync).

## Ki ki ache

- **Support Log** — ticket submit, auto Ticket ID, search/filter, CSV export
- **Equipment Issue/Return Log** — ICT theke ke ki product nilo (cable, projector, mouse etc.), kobe, kon kajer jonno, return tracking
- **Inventory** — Computer Labs, PC/Projector/Switch/Router configuration shoho, classroom projector count
- **Reports** — shob module-er combined summary + CSV export
- **Admin Panel** — Dashboard, Staff List, Staff Access Control (granular permission), Increment & Promotion Report

## ⚙️ Setup (ekbar e kore felle ar lagbe na)

### Step 1 — Supabase project banan
1. https://supabase.com -e free account banan, **New Project** click korun
2. Project ready hote 1-2 minute lagbe

### Step 2 — Database tables banan
1. Supabase dashboard-e left side **SQL Editor** e jan
2. `supabase/schema.sql` file-er shob content copy-paste korun
3. **Run** chapun — eta 5 ta table banabe (tickets, staff, labs, assets, issues) + starting staff/lab list seed kore dibe

### Step 3 — API Keys nin
1. Supabase dashboard-e **Project Settings → API** e jan
2. **Project URL** ar **anon public** key copy korun

### Step 4 — Vercel-e Environment Variables set korun
1. Vercel project dashboard-e **Settings → Environment Variables** e jan
2. Add korun:
   - `VITE_SUPABASE_URL` = apnar Project URL
   - `VITE_SUPABASE_ANON_KEY` = apnar anon public key
3. **Save** kore **Redeploy** korun (Deployments tab → latest deployment → "..." → Redeploy)

Eitai — ekhon shob browser/device theke same shared data dekha jabe, real-time sync shoho.

### Local-e test korar jonno
`.env.example` file-ke `.env` name-e copy korun, nijer Supabase URL/Key boshan:
```bash
cp .env.example .env
npm install
npm run dev
```

## Access Control (kon staff ki dekhbe)

1. **Full Admin** — `Admin Panel` tab-e single passcode diye shob kisu dekhte/edit korte pare.
   Default passcode: **`ict2026`** — `src/components/AdminGate.jsx` file-e change korun.
2. **Staff (limited) Login** — Admin Panel → **Staff Access Control**-e kono staff-er personal passcode set kore, "Equipment Log" / "Inventory" / "Reports" checkbox on korle, shey staff direct oi module-e login korte parbe, full admin panel na dekhe.

## Customize korar jaiga

- Category/Department dropdown list: `src/data/constants.js`
- Inventory types: `src/data/inventoryConstants.js`
- Admin passcode: `src/components/AdminGate.jsx`
- Color/theme: `tailwind.config.js`
- Database schema: `supabase/schema.sql`

## Data backup

Data ekhon Supabase-e (cloud) thake, tai browser cache clear korle data muche jabe na. Tarporeo regular CSV export rakha bhalo practice — protyek table-e "Export CSV" button ache, ar Reports tab-e combined summary export-o ache.

Supabase free tier-e database backup/restore option-o ache (Project Settings → Database → Backups).


