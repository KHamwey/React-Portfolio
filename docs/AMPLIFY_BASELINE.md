# Pre-upgrade baseline (Stage 0)

Before merging dependency upgrades, record the **last successful Amplify build** in the AWS Amplify Console (App → Hosting → **Redeploy** target). This lets you roll back in one click if a preview fails.

## Git rollback tag

A lightweight tag marks the repo state before the staged upgrade:

- Tag name: `pre-upgrade-baseline`
- Create / update locally: `git tag -f pre-upgrade-baseline && git push origin pre-upgrade-baseline --force-with-lease` (only if you intend to move the tag; otherwise omit `-f`)

Emergency full reset (only if coordinated with all clones): see the project upgrade plan rollback section.
