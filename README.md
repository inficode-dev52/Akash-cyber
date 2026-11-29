# Akash Cyber Cafe — Premium multi-page website

A mobile-first vanilla HTML/CSS/JavaScript site with 10 separate public pages, a centralized three-language selector, official-service directory references, private document request backend with upload progress and WhatsApp handoff, and protected owner dashboard.

## Project structure

```text
akash-cyber-cafe/
├── index.html, about.html, services.html, csc-services.html
├── maharashtra-services.html, printing.html, document-upload.html
├── contact.html, privacy-policy.html, terms.html
├── admin/index.html
├── assets/ (favicon + original SVG artwork)
├── css/ (style, responsive, animations, admin)
├── js/ (navigation, translations, language, services, upload, validation, admin)
├── worker/src/index.js
├── worker/schema.sql
├── worker/wrangler.toml
├── scripts/generate-admin-hash.mjs
└── docs/ (setup, deployment, admin setup, security)
```

## Business information
- Akash Cyber Cafe
- Owner: Akash Bramhane
- Phone / WhatsApp: 9370690390
- Email: akashcyber004@gmail.com
- Address: Near Ambedkar Putla, in front of MCM Biryani, Erandol – 425109, Maharashtra, India.
- Credit: Powered by InfiCode Software — https://inficode-website.inficodedev.workers.dev

## Test and deploy
See `docs/SETUP.md`, `docs/DEPLOYMENT.md`, `docs/ADMIN_SETUP.md`, and `docs/SECURITY.md`. Backend functionality requires provisioned Cloudflare D1/R2 resources and secrets. It is not live until the owner deploys it to their Cloudflare account.

## Official information references
- Aaple Sarkar service portal: https://aaplesarkar.mahaonline.gov.in/
- Aaple Sarkar service list: https://aaplesarkar.mahaonline.gov.in/en/CommonForm/CitizenServices_RTS
- Maharashtra Rural Development RTS: https://rdd.maharashtra.gov.in/en/right-to-public-services-act/
- CSC overview (PIB): https://www.pib.gov.in/PressReleasePage.aspx?PRID=2144094
- CSC portal: https://www.csc.gov.in/
- Maharashtra Government: https://www.maharashtra.gov.in/

## Honest implementation status
The repository includes frontend pages, multilingual shell translations, service directories, a Worker backend, D1 schema, private R2 upload flow, and owner dashboard source. Cloudflare deployment, resource provisioning, owner credentials, production cookie verification, external WhatsApp delivery, Turnstile, malware scanning, and live browser/device testing remain to be completed by the account owner. See the testing report delivered with the project.
