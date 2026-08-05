# Brazen Wear Atelier website completion status

Updated: 5 August 2026

## Goal

Promote the approved Brazen visual direction into the real Shopify storefront, close the 4 August audit findings, verify the full customer journey, obtain independent review, secure final deployment approval, publish, verify the public site, and record every material change.

## Acceptance bar

- Real Shopify theme implementation, preserving checkout, cart, search, product variants and Shopify-managed content.
- No synthetic or interim imagery represented as physical product proof.
- Approved commercial facts, policy links and contact/order handling.
- Complete desktop, tablet and mobile journeys for every audited route.
- Keyboard, focus, contrast, target-size, reduced-motion and screen-reader fundamentals verified.
- Responsive images, stable layout, complete metadata and valid product structured data.
- Fresh real-browser captures and interaction QA for every route at 375, 768 and 1280 pixels.
- Independent fresh-context reviewers return no material blocker.
- Explicit founder approval immediately before the production deployment.
- Public-domain smoke test after deployment and a complete change log.

## Current facts

- `brazenwear.com` is live on Shopify using main theme `Brazen Atelier Codex 2026-05-23` (theme ID `195183280511`).
- The local folder is an isolated static staging prototype, not a Shopify theme checkout.
- Shopify CLI is not installed locally.
- The store has three active products. Vault and FEROX use interim/generated imagery; Structural Harness has one image.
- `photos/inbox/` contains shot-list documents only and no physical product photographs.
- Privacy and Terms routes are live. Refund and Shipping policy routes currently return 404.

## Current staging state

- The 18-route static reference implementation is complete and has post-edit browser evidence at 375 x 844, 768 x 900 and 1280 x 900.
- Source validation passes for HTML structure, JSON-LD, local links and media, sitemap XML, design-token discipline and removed legacy claims.
- The independent review ledger is maintained in the task workspace; review claims are not embedded in this release source.
- The public Shopify theme has not been changed.

## Active blockers

1. Founder approval is required before installing Shopify CLI, a new local dependency, or an authenticated theme checkout must be supplied.
2. Finished physical product photography and confirmed usage rights are required to satisfy the product-proof launch gate.
3. The founder must decide whether FEROX remains public or is hidden pending catalogue reconciliation.
4. Safety/traceability, material or chemical declaration, distance-selling and returns, shipping, packaging EPR, registry-control and Shopify-readiness gates remain open.
5. Shopify authentication may require an interactive founder login after the CLI is installed.
6. Final production deployment requires a separate explicit approval after preview QA passes.

## Next executable step

After dependency approval or receipt of an authenticated theme checkout, download the main theme into an isolated working copy and port this reference into the real Shopify architecture. Do not deploy until physical-product, operational and legal gates pass and the founder gives explicit final approval.
