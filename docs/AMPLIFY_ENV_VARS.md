# Migrating `REACT_APP_*` variables to AWS Amplify

1. Open **AWS Amplify Console** → your app → **Hosting** → **Environment variables**.
2. Add each variable name exactly as used in code (e.g. `REACT_APP_SITE_NAME`).
3. Redeploy the branch so the build picks up new values.

**Important:** Anything prefixed with `REACT_APP_` is embedded in the static JavaScript sent to browsers. Do **not** store private API keys or database credentials there—use a backend or Amplify functions for secrets.

Vite is configured with `envPrefix: ['VITE_', 'REACT_APP_']`, so existing Amplify `REACT_APP_*` keys continue to work after the CRA → Vite migration.

This repo documents required keys in `.env.example` (names only). Local overrides belong in `.env.local` (gitignored).
