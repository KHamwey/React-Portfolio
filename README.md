# Kyle Hamwey — Portfolio

Modern Vite + React portfolio with an AWS / systems visual language. Call and chat integrations (Amazon Connect CTAs + Lex V2 widget) stay wired to the same Amplify `REACT_APP_*` environment variables.

## Stack & deploy

- **React 19** + **Vite 6**
- **Framer Motion** for section motion
- **Amazon Lex V2** chat widget (`src/components/LexChat`)
- **AWS Amplify:** [`amplify.yml`](amplify.yml) — Node **20**, `npm ci`, `npm run build`, artifacts from `build/`
- **Environment variables:** see [`.env.example`](.env.example). Vite is configured with `envPrefix: ['VITE_', 'REACT_APP_']` so existing Amplify keys keep working.

## Scripts

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # output → build/
npm run preview  # preview production build
```

## Integrations

| Feature | Source |
|--------|--------|
| Call AI assistant | `tel:+18774246658` CTAs in nav / hero / about / contact |
| Book a call | Google Calendar schedule URL in `src/constants/links.js` |
| Lex chat widget | Cognito Identity Pool + Lex V2 via `REACT_APP_*` |
| Footer badge | Terraform Connect call-center repo |
