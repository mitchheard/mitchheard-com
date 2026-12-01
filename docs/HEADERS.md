# Security headers

The site is a static export on Render, so response headers are set in the Render dashboard, not in
code. Two things are in code because they can be: a Content-Security-Policy `<meta>` tag
(`src/lib/csp.ts`, used in `src/app/layout.tsx`) and a referrer `<meta>` tag.

## Add these in Render

Dashboard → `mitchheard-com` → Settings → **Headers**. Path `/*` for each:

| Header | Value | Why |
| --- | --- | --- |
| `X-Frame-Options` | `DENY` | Stops other sites framing this one. Meta CSP can't do this. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Same as the meta tag, applied to non-HTML responses too. |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=()` | The site uses none of these. |
| `Strict-Transport-Security` | `max-age=31536000` | Browsers stay on HTTPS. Only add `includeSubDomains` if every subdomain is HTTPS. |

Check with `curl -sI https://www.mitchheard.com/`. Cloudflare sits in front and may already add some of these.

## If you add a third-party script, embed or font

Add its origin to `src/lib/csp.ts`. Without that the browser silently blocks it. The console shows
"Refused to load ... because it violates the following Content Security Policy directive".
