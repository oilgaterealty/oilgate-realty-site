# Oilgate Realty

Public site for **oilgaterealty.com** (Akron and Northeast Ohio).

One shell with tabs that stay on top: Home, Stays, Rentals, Scout, Construction, Calculators,
Commercial (soon), Tenants (soon) and Capital (Investors and Lenders). Stays, Scout, Construction,
Calculators, the investor portal and the rental property pages open inside the shell, so visitors
never leave Oilgate Realty.

## Layout

- `public/` static site: `index.html`, `tokens.css` (every colour, space and radius), `styles.css`, `app.js` (path routes and in-shell takeovers), images, `404.html`
- `src/index.js` Cloudflare Worker: `www` to apex, app routes serve the shell, unknown apex paths go to the vacation rentals site (old Lodgify links), previews are `noindex`
- `wrangler.toml` Worker `oilgate-realty-site` on the Realty Cloudflare account

## Deploy

```sh
npx wrangler deploy
```

Owner-only preview (owner decision 2026-12-11): the public still sees the coming soon page on oilgaterealty.com. The `oilgate-realty-coming-soon` Worker passes a browser holding the private preview cookie to this Worker (service binding `SITE`). The key is in Oilgate keys (`oilgaterealty-preview-key.dpapi`); `?preview=off` clears the cookie. workers.dev is off.
oilgaterealty.com and www are still served by the `oilgate-realty-coming-soon` Worker. Cutover means moving
those two custom domains to this Worker (add `routes` with `custom_domain = true`), and only with the owner's go-ahead.

## Checks

```sh
npx github:oilgaterealty/oilgate-design-check https://oilgaterealty.com/ --header "Cookie: ogr_preview=<key>" --brand oilgate-realty
```

Last run (2026-12-11): 37 pass, 3 fail, 3 manual.
- `S15` (P0): tabs past the right edge at 390px. They sit in a swipeable one-row tab bar, which is the owner's chosen design. Open owner decision.
- `V01`: no vivid accent. Oilgate Realty's palette is navy on white with no vivid colour. Open owner decision.
- `A-LIGHTHOUSE`: SEO 69 on the preview only, because previews send `X-Robots-Tag: noindex`. Performance 90, accessibility 100, best practices 100.
- Brand add-on `B01`: the Logo Depot only has the old `OGR Logo.png`, not the owner's preferred transparent logo used here.

Previous Antigravity hub (GitHub Pages) is kept at tag `hub-2026-11-28`.