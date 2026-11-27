# Security scan log (git history + env files)

**Date:** 2026-04-20 (local audit)

## Manual git history checks

Commands (re-run anytime from repo root):

```bash
git log -p --all --full-history -- .env .env.local .env.production.local
git log -p --all -G 'AKIA|aws_secret_access_key|AWS_SECRET|BEGIN RSA PRIVATE KEY|BEGIN PRIVATE KEY|xox[baprs]-|ghp_|gho_|ghs_|api[_-]?key|secret'
```

**Result (this clone):** No commits were returned for tracked `.env*` paths in history (good — `.env` should stay gitignored). No pattern hits were listed from the second command in the automated check run during this upgrade.

> If your fork ever committed `.env`, **rotate** any exposed credentials at the provider, then consider `git filter-repo` per your security policy. Coordinate force-pushes with collaborators.

## Dedicated scanners

Recommended (pick one):

```bash
docker run --rm -v "$PWD:/repo" trufflesecurity/trufflehog:latest git file:///repo --only-verified
# or
gitleaks detect --source . --no-banner
```

**This workspace run:** `gitleaks` / `trufflehog` / Docker were not available in the sandbox path used for automation; run one of the commands above on a developer machine or in CI for a full scan.

## Follow-up

- Keep secrets out of `REACT_APP_*` (they ship in the browser bundle).
- Store build-time public config in **Amplify environment variables** (see `docs/AMPLIFY_ENV_VARS.md`).
