# THE APT FILES — Security and deployment notes

## What this release is

This is a read-only static website. It has no accounts, comments, uploads, payments, contact forms, APIs, analytics, cookies, local storage, third-party libraries, or remote font dependencies. Episode content is bundled in `season-data.js` and `seasons/`; the reader and the comic panel renderer are local JavaScript that builds SVG with DOM APIs.

## OWASP Top 10:2025 alignment

This release includes design mitigations relevant to the current OWASP Top 10:2025 categories. The Top 10 is an awareness document, not a certification or a complete security test.

| Category | Design choice in this release |
|---|---|
| A01 Broken Access Control | No private routes, user accounts, or privileged actions exist. |
| A02 Security Misconfiguration | `_headers` supplies CSP, frame protection, MIME-sniffing protection, referrer and permissions policies. Host configuration must be checked after deployment. |
| A03 Software Supply Chain Failures | No third-party runtime dependencies, package manager, CDN scripts, or remote fonts. Review source changes and hosting/build provider settings. |
| A04 Cryptographic Failures | No secrets or sensitive user data are collected. Serve only over HTTPS. |
| A05 Injection | Search input is used only for local string matching. Display content uses DOM APIs and `textContent`; no `innerHTML`, `eval`, or dynamic code execution. |
| A06 Insecure Design | Static read-only design with no high-risk interaction surfaces. |
| A07 Authentication Failures | No authentication mechanism is present. Do not add login or account features without a separate threat model. |
| A08 Software or Data Integrity Failures | Keep story data and assets version-controlled; review source and build/deploy changes. |
| A09 Security Logging & Alerting Failures | No browser telemetry is collected. Configure uptime/security logging and alerts at the static hosting platform. |
| A10 Mishandling of Exceptional Conditions | Invalid episode indexes and page states are safely clamped; unavailable content gets a controlled message. |

## Security headers

The included `_headers` file is suitable for static hosts that support this convention, including Netlify and Cloudflare Pages. If using another host, configure equivalent HTTP response headers in the hosting platform or web server. The CSP meta element in `index.html` is only a fallback: `frame-ancestors` and some other directives must be delivered as HTTP headers.

Recommended response headers:

- `Content-Security-Policy`: default-src 'none'; base-uri 'none'; object-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'none'; connect-src 'none'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests; require-trusted-types-for 'script'; trusted-types 'none'
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: no-referrer`
- `X-Frame-Options: DENY`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Resource-Policy: same-origin`
- `X-Permitted-Cross-Domain-Policies: none`

Enable HSTS at the host only after HTTPS is working and you have confirmed all relevant subdomains can also serve HTTPS. Do not blindly enable `includeSubDomains` or preload for a domain that is not ready.

## Deployment

1. Upload the site files to a static host. Do not upload the hidden `.git` folder: an exposed `/.git/` lets anyone download the full project history.
2. Enable HTTPS and redirect HTTP to HTTPS.
3. Confirm the host is applying `_headers`, and that `/.git/config` returns 404.
4. Verify CSP in browser developer tools; fix blocked resources rather than weakening policy.
5. Run a current vulnerability scan and check the deployed response headers.
6. Re-check external MITRE and OWASP references periodically because mappings and guidance can change.

## Content and attribution policy

Episode stories are fictionalized composites. A named group in the “threat lens” is research context, not automatic attribution for the fictional events. Technique IDs, MITRE group IDs, and D3FEND references should be revalidated against MITRE ATT&CK and D3FEND before each public release. Technique IDs and names were last checked against ATT&CK v20.2 (Enterprise and ICS) on 2026-12-29. D3FEND names and IDs were checked on the same day; which countermeasure is paired with which technique is the authors’ choice, not an official MITRE mapping.
