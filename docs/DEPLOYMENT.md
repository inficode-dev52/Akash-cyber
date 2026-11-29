# Cloudflare deployment

1. Create the R2 bucket and D1 database using `docs/SETUP.md`.
2. Replace `REPLACE_WITH_D1_DATABASE_ID` in `worker/wrangler.toml` with the ID returned by `wrangler d1 create`.
3. Apply `worker/schema.sql` to the remote database.
4. Configure `ADMIN_PASSWORD_HASH` and `SESSION_SECRET` as Worker secrets. Confirm `OWNER_EMAIL` and `RETENTION_DAYS` in vars.
5. From the project root run `npx wrangler deploy --config worker/wrangler.toml`.
6. Test `/api/health`, each public page, the upload flow, and `/admin/` on the deployed hostname.
7. Configure a custom domain in Cloudflare after the initial deployment if desired.

Static assets are served by the Workers Static Assets binding. API requests are routed through the Worker first. R2 is private: do not enable public bucket access or add an R2 public custom domain. D1 stores request metadata; file bytes are stored in R2.

This repository is deployment-ready configuration, not a claim that a Cloudflare account has been provisioned or that deployment has occurred. Cloudflare account access, resource IDs and secrets must be supplied by the owner during setup.
