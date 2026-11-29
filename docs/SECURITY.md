# Security notes and operational checklist

- R2 bucket must remain private. Never enable public access.
- Uploaded files are limited to 5 per request, 10 MiB each, with extension and MIME checks on the server.
- The server generates opaque storage keys and random request IDs. Original names are sanitized before metadata storage.
- Owner dashboard APIs require a valid HMAC-signed HttpOnly cookie. Every admin endpoint authenticates independently.
- Password verification uses PBKDF2-HMAC-SHA-256 with 310,000 iterations and a random salt. Secrets are Worker secrets, not frontend values.
- D1 stores request metadata only. Do not add document contents or sensitive form data to logs.
- Scheduled cleanup deletes requests and R2 objects older than `RETENTION_DAYS` (default 30).
- Contact the customer via the supplied phone only for this request. Do not ask for OTPs, passwords, UPI PINs or biometrics.

## Before public launch
- Add Cloudflare Turnstile to the public upload form and verify its token server-side; configure its site/secret keys. (This starter uses per-IP D1 rate limits but does not claim Turnstile integration.)
- Configure Cloudflare WAF/rate limiting and alerts.
- Add an owner notification integration only after the owner supplies credentials. WhatsApp click-to-chat is manual and does not attach uploaded files.
- Test cookie/session behavior on the production hostname (HTTPS required).
- Review applicable privacy, consumer and data protection obligations with a qualified professional.
- Verify backup/restore and incident response procedures.

## Limitations
The current owner file endpoint streams a private file after authorization, rather than issuing public object URLs. Browser download filenames are sanitized. The starter does not implement WhatsApp Business API delivery, malware scanning, CAPTCHA/Turnstile, automated customer status notifications, or an owner multi-user role system. Do not claim those are active.
