# Brazen Wear Atelier — Agency-grade local build

A complete, isolated local redesign intended to reach the standard of a serious independent agency build while remaining truthful about current product evidence and live Shopify boundaries.

## Design contract

- Canonical BWA palette: Void `#050505`, Charcoal `#151515`, Oxblood Black `#200E0E`, Gunmetal `#3A3A3A`, Burnished Steel `#8A8A84`, Bone `#E8E3DA`.
- Canonical type system: Cormorant Garamond display, Inter body/navigation, IBM Plex Mono for codes and states.
- Full-bleed editorial entry inspired by the supplied blueprint’s top-left homepage reference.
- Controlled desire: cinematic entry → factual object rail → material/doctrine proof → atelier → journal → correspondence.
- BRZ maker mark integrated as a quiet foundry signature.
- No gradients, saturated accents, rounded startup UI, discount mechanics, countdowns or scarcity theatre.
- Product proof and commerce detail are kept on the collection/PDP layer rather than forced into the campaign hero.

## Local run

```bash
cd /Users/user/Documents/Brazen/research/brazen-agency-grade-2026-08-04
uv run preview_server.py
```

Open `http://127.0.0.1:8773/index.html`.

## Routes

- `index.html` — brand homepage
- `objects.html` — Collection Zero / two active objects
- `vault.html` — Vault Crossbody PDP
- `structural-harness.html` — Structural Harness PDP
- `atelier.html` — process and proof
- `bespoke.html` — private commissions
- `journal.html` — editorial archive direction
- `journal-d-ring.html` — dated note on visible closure and object architecture
- `journal-tannery.html` — dated note on material claims and provenance boundaries
- `journal-use-evidence.html` — dated note on care, patina and assessed repair
- `care.html` — care and repair
- `contact.html` — correspondence
- `shipping-returns.html` — shipping and returns
- `privacy.html` — privacy structure
- `terms.html` — terms structure
- `accessibility.html` — accessibility standard
- `404.html` — missing-object route
- `robots.txt` / `sitemap.xml` — local SEO handoff artefacts
- `preview_server.py` — dependency-free local server with the branded unknown-route response

## Current live facts used

- Vault: £545 Burnished Brass / £625 Blackened Steel.
- Vault: 21 × 15 × 6.5 cm / 480g.
- Vault: full-grain bridle leather, vegetable-tanned; made to order in London; lead time confirmed by email.
- Structural Harness: £480, S–XL; full-grain vegetable-tanned hide; 316L stainless hardware; made to order in London; ships within 21 days.
- Duties and taxes: calculated at checkout where available.
- Active catalogue currently resolves to Vault and Structural Harness.
- Monastic Collar route returns 404 and is deliberately excluded.

## Image truth boundary

The Vault visual family is synthetic/rendered or otherwise unverified. `harness-interim.jpg` is copied from the supplied BWA brand-system asset and is treated as source-supplied but unverified; its product identity and commercial rights are not independently confirmed. All such imagery is disclosed in the local prototype and must be replaced or independently cleared before public publication.

The iCloud asset audit found one strong likely-real harness photograph, but product identity, ownership, rights and physical provenance remain unverified. It is not silently promoted into the approved asset set.

## Current staging verification

- All customer-facing routes are exercised at 375px, 768px and 1280px with one H1, no broken images and no horizontal overflow.
- Fonts load: Cormorant Garamond, Inter, IBM Plex Mono.
- Images load successfully.
- Menu target IDs are present.
- Product and collection JSON-LD added only for active products.
- Source-level audit confirms no pure white, gradient, invented gold or legacy technical background rule remains in the final CSS.
- Browser errors clean during the current local pass.
- Responsive image derivatives, intrinsic dimensions, loading priority and `srcset` metadata are present for the current interim visual family.
- Indexed routes carry Open Graph and Twitter card metadata; product schema identifies imagery and made-to-order availability without inventing unapproved shipping or returns promises.

## Release-review status

This candidate is a **local staging build**, not a public-launch certification and not a Shopify theme package. Exact-current fresh-context review results are recorded outside the release source in the task review ledger so an older report cannot be mistaken for approval of a newer build.

The staging evidence includes 18 routes at three recorded CSS viewports, focused interaction captures, source validation, accessibility checks and a local performance payload audit. The deployed Shopify preview and public URL must be re-audited after the approved theme port because the CDN, Liquid output, native forms, cart, search and checkout are not represented by this static server.

## Publication gates

1. Photograph and QC-pass the actual Vault before replacing AI/interim visuals.
2. Verify image rights, model permissions and provenance for any iCloud asset.
3. Decide whether FEROX remains public or is hidden, then reconcile its price, copy and imagery.
4. Clear product safety/traceability and material or chemical declaration gates.
5. Approve distance-selling, returns, privacy, terms and contact wording.
6. Clear shipping, packaging EPR and registry issue-control gates.
7. Fix live collection routing and PDP image alternatives during the theme port.
8. Connect contact/bespoke forms to the approved Shopify-native operational system.
9. Obtain authenticated Shopify theme access and build an isolated preview without changing the live theme.
10. Perform final live accessibility, performance, metadata, cart and checkout acceptance before publication.
11. Obtain explicit founder approval immediately before deployment.
12. Do not publish the static prototype directly as Shopify; map the route/content system into the approved theme implementation.
