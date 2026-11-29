# Local setup

## Requirements
- Node.js 20+ and npm
- Cloudflare account with Workers, D1 and R2 enabled
- Wrangler CLI (`npm install -g wrangler`)

## Preview the static frontend
From the project root run `npx wrangler dev --config worker/wrangler.toml`. The Worker serves the static files and `/api/*` routes. Uploads/admin require the D1 and R2 resources and secrets below; a plain static file server is not a valid backend test.

## Create Cloudflare resources
1. `npx wrangler login`
2. `npx wrangler r2 bucket create akash-cyber-cafe-private-docs`
3. `npx wrangler d1 create akash-cyber-cafe`
4. Copy the returned D1 database ID into `worker/wrangler.toml`.
5. Apply schema: `npx wrangler d1 execute akash-cyber-cafe --file=worker/schema.sql --remote`.
6. Set Worker secrets: `npx wrangler secret put ADMIN_PASSWORD_HASH` and `npx wrangler secret put SESSION_SECRET`.
7. Set `OWNER_EMAIL` to the business owner's verified email in the Worker vars. Do not share owner credentials.

## Owner password hash
Run `node scripts/generate-admin-hash.mjs 'a-long-unique-password'` on a trusted computer. Copy the full printed value into `wrangler secret put ADMIN_PASSWORD_HASH`. Never commit the password or hash to Git. Generate a unique random secret for `SESSION_SECRET` (at least 32 random bytes); set it with `wrangler secret put SESSION_SECRET`.

The owner dashboard URL is `/admin/`. The login is restricted to `OWNER_EMAIL`; no public registration route exists.
