import { UMAMI_INSTANCE_URL } from "@/lib/umami-bootstrap";

/* Content-Security-Policy, delivered as a <meta> tag in the root layout because the static export
   can't set response headers itself. Meta CSP can't carry frame-ancestors; that one lives in the
   Render header rules (see docs/HEADERS.md).

   'unsafe-inline' for scripts is required: Next's static export writes inline bootstrap scripts and
   there's no per-request nonce on a static host. The rest is tight: the only third party allowed is
   the Umami instance, for its script and its beacon. If you add an embed, font CDN or analytics
   tool, add its origin here or the browser will block it. */
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${UMAMI_INSTANCE_URL}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self' ${UMAMI_INSTANCE_URL}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-src 'none'",
].join("; ");
