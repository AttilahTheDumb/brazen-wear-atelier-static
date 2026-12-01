# Brazen Wear Atelier static storefront

Preservation snapshot of the static storefront and its editorial assets. The repository retains a Pages workflow and custom domain. On 1 December 2026 the public homepage returned Shopify markup and different HTML from this snapshot. Before any production change, confirm the active theme and DNS with the domain owner.

## Recover and retire

Preserve commit cad0532d842dc5f0e923833b375f884c2521a9af and its licensed assets under restricted ownership. Serve that checkout locally with `python3 -m http.server 3000 --bind 127.0.0.1` and compare navigation, assets, product routes and policy pages with the active store. A Pages build publishes the repository root. Keep recovery notes and private material outside it.

Inventory DNS records and TTLs, the Pages custom domain, certificates, canonical routes, redirects, forms and contact destinations. Export the active storefront theme privately. Record the last successful deploy on each host and rehearse rollback on an isolated preview hostname. Once the owner confirms authority and legacy traffic handling, obtain approval for removing the domain mapping and disabling deployment. Retain the tagged snapshot and an offline backup.
