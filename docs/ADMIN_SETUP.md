# First administrator setup

There is intentionally no public account creation endpoint. Configure the first owner from a trusted machine:

1. Confirm the owner's email address and place it in `OWNER_EMAIL`.
2. Generate a strong unique password (14+ characters) and hash it with `node scripts/generate-admin-hash.mjs "..."`.
3. Store the generated hash using `npx wrangler secret put ADMIN_PASSWORD_HASH`.
4. Generate a random secret with at least 32 bytes of entropy and store it using `npx wrangler secret put SESSION_SECRET`.
5. Deploy, then sign in at `/admin/`.
6. Keep the password manager entry private. Rotate the password by generating and setting a new hash. Rotate the session secret to invalidate existing sessions.

Sessions are HttpOnly, Secure, SameSite=Strict cookies with an 8-hour lifetime. Login attempts are rate-limited by source IP using D1. Owner APIs verify the signed session on every request.
