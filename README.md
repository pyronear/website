# Pyronear website

Pyronear's official website, built with [Hugo](https://gohugo.io/) (extended, v0.166 or newer).

## Run locally

```shell
brew install hugo   # or see https://gohugo.io/installation/
hugo server
```

Then open http://localhost:1313. Build the static site into `public/` with:

```shell
hugo --gc --minify
```

## Where things live

| What | File |
| --- | --- |
| Home page (hero, the four steps, the open tool, the map, the ways to join, contact form; `hero.emph` is the phrase of the title that gets the amber stroke) | copy in `content/_index.<lang>.md`, markup in `layouts/home.html`; the map of France is the one of Deployments (`layouts/_partials/deploy-map.html`); the figures take their values from `data/figures.yaml` by `id`, and their labels from the copy |
| Other pages (About, How it works, Deployments, Support us, News, FAQ) | `content/<page>/index.<lang>.md` |
| How it works opening (four steps played over a camera feed) | `feed` in `content/how-it-works/index.<lang>.md` (the steps, the manual-control label, the confirmed-alert card), `layouts/_partials/chain.html`, `assets/js/chain.js`; the alert figures come from the home `hero.alert`. `content/how-it-works/feed.jpg` is the view from the Fontainebleau mast with a smoke plume added by an AI edit; if it changes, update the smoke box (`--x --y --w --h`, percent of the image) |
| Buttons, form labels, short UI text | `i18n/<lang>.yaml` (`i18n/ca.yaml` for Catalan) |
| Key figures (home and About) | `data/figures.yaml` |
| Deployments map: shaded departments, regions and countries | `data/deployments.yaml` |
| Outlines of each country's departments or regions (generated, do not edit by hand) | `data/maps/<country>.json` |
| Deployments opening (a coverage study on an illustrative terrain, with a real line-of-sight analysis) | `layouts/_partials/coverage.html`; `node scripts/coverage-study.mjs` writes its images in `content/deployments/` and `data/coverage.json` (needs ImageMagick) |
| Partners | `data/partners.yaml` |
| Supporters | `data/sponsors.yaml` |
| Get involved (an installation photo with the volunteers count, then the ways in as collapsible cards) | `paths` and `territory` in `content/support/index.<lang>.md`, markup in `layouts/support.html`; an action's `url` is `contact` (the contact form), a `page` of the site, or an outside address; `figure` picks a value of `data/figures.yaml` by `id` |
| News items | `data/news.yaml` |
| FAQ (questions by theme, linked from the footer; also published as schema.org `FAQPage` data for search engines) | `groups` in `content/faq/index.<lang>.md` (`q`, `a`, and optionally `page` plus `link` for a link to another page), markup in `layouts/faq.html`. Only state what Pyronear can back up |
| Site settings, languages, social links | `hugo.toml` |
| Navigation and footer | `footer` in `hugo.toml` `[params]` sets three groups of pages (each a title key from `i18n/` and page paths): dropdowns in the nav, columns in the footer; its text is in the `footer*` keys of `i18n/<lang>.yaml`, and the social links show as icons on its bottom line |
| Website / contact Worker settings | `wrangler.toml` / `worker/wrangler.toml` |
| Templates | `layouts/` |
| Contact section background (the aerial forest of the former pyronear.org hero, an Unsplash photo) | `assets/img/contact-forest.jpg` |
| Styles and scripts | `assets/css/main.css`, `assets/js/` |
| Images | `static/img/`; photos used in a page's Markdown go next to it in `content/<page>/` (the hero photo is in `assets/img/`) |
| Link previews (Open Graph, X/Twitter; one share image for every page, made from the hero photo and the wordmark) | `layouts/_partials/social.html`, `static/img/og.jpg`, `shareImageAlt` in `i18n/` |

Each page's URL is set by `slug` in its front matter. Shared templates and resource settings live in the `cascade` entries in `hugo.toml` and apply to every translation.

Languages: French (default, served at `/`), English (`/en/`), Spanish (`/es/`) and Catalan (`/es-ct/`).

### Ordering

- News items: newest first, every item dated. All items are listed on the News page. Add `featured: true` (with an `image` and `alt` text in all four languages) to show an item on the home page and at the top of the News page (keep it to 3). Quote dates (`date: "09.2025"`).
- Partners and supporters: newest last. Add `home: true` to a supporter to also show its logo in the partners strip of the home page.

### Images and embeds in pages

- Put photos in the page folder (for example `content/how-it-works/`) and reference them by file name: `![Alt text](photo.jpg)`. They are converted to WebP at several sizes. Strip location metadata (GPS) before adding a photo.
- `{{< gallery >}} ... {{< /gallery >}}` shows the images inside as a grid.
- `{{< youtube id="VIDEO_ID" title="..." loading="lazy" >}}` embeds a video from youtube-nocookie.com.
- `{{< hf-space space="owner/name" src="https://owner-name.hf.space" image="frame.jpg" camera="…" label="…" box="left top width height" caption="…" >}}` shows a camera frame with the detection drawn over it (box in percent of the image); clicking it loads the Hugging Face demo in its place.

### Deployment map

The Deployments page shows a static map of one country at a time, with the departments (France) or regions (elsewhere) where at least one camera runs shaded. Key figures sit next to the map, above the list of countries that picks which map is shown. Everything comes from `data/deployments.yaml`:

- In France, an entry with `dept` (the department code, in quotes: `"07"`, `"2A"`) shades that department.
- Elsewhere, an entry has `country` (the two-letter code of its map in `data/maps/`) and `region` (the code of the region in that map, e.g. `ES-B`). An entry with only `country` adds the country without shading anything.
- `name` is optional and shows with `place` when hovering the area.
- The number of French departments and the number of countries on the page are counted from these entries. The "countries" figure of the home and About pages is separate: update it in `data/figures.yaml`.

```yaml
- name: SDIS 07
  dept: "07"
  place: { fr: Ardèche, en: Ardèche, es: Ardèche, es-ct: Ardèche }
- name: ADF Subirats
  country: es
  region: ES-B
  place: { fr: Barcelone, en: Barcelona, es: Barcelona, es-ct: Barcelona }
```

Stay at department or region level, never the exact position of a station. A new country also needs its name in `i18n/` (`country_<code>`) and its map.

The French outlines (`data/maps/fr.json`) are simplified from IGN open data (Admin Express, Licence Ouverte 2.0). The others come from [Natural Earth](https://www.naturalearthdata.com/) admin-1 (10m, public domain), with the ISO 3166-2 codes (Italy merged into regions):

```bash
npx --yes mapshaper@0.6.102 ne_10m_admin_1_states_provinces.shp -filter "iso_a2 == 'ES'" -clip bbox=-10,35.5,5,44 \
  -each "code = iso_3166_2" -dissolve code -simplify 10% keep-shapes -proj +proj=laea +lat_0=40 +lon_0=-3.5 \
  -o es.geojson format=geojson && node scripts/region-map.mjs code 300 < es.geojson > data/maps/es.json
```

### Adding a partner or supporter

Add an entry to `data/partners.yaml` or `data/sponsors.yaml` with a `description` in every language. For a partner, keep it to one short line saying who they are (for example "Service d'incendie et de secours de l'Ardèche"):

```yaml
- name: Example
  url: https://example.org/
  logo: /img/example.png
  description:
    fr: ...
    en: ...
    es: ...
    es-ct: ...
```

Put the logo in `static/img/` (about 400 px wide is enough) rather than linking to an external image, which breaks when the other site changes.

If the partner brings a new department or country, also add it to `data/deployments.yaml` (see "Deployment map") so the map, its hover label and the figures follow.

## Deployment

Cloudflare Workers Builds connects `pyronear/website` to `pyronear-website` in the **Pyronear** account and runs all tests, builds, previews and deployments from Git events.

The commands are defined in `package.json`. Configure Workers Builds to run them as follows.

| Worker and branch | Root directory | Build command | Deploy or Preview command |
| --- | --- | --- | --- |
| `pyronear-website` on `main` | `/` | `pnpm run build` | `pnpm run deploy` |
| `pyronear-website` on other branches | `/` | `pnpm run build` | `pnpm run preview` |
| `pyronear-contact` on `main` | `worker` | `pnpm --dir .. run contact:test` | `pnpm --dir .. run contact:deploy` |

Switch both production Workers and Previews Base after the scripts reach `main`. Keep the direct Wrangler commands on preview branches until those branches contain the scripts.

The Cloudflare build image includes pnpm. The `wrangler` script uses `pnpx` to pick up Wrangler 4 fixes within `>=4.171.0 <5.0.0`.

Use `NODE_VERSION=22.23.4` for both Workers and `HUGO_VERSION=0.166.0` for the website. Enable Previews and include all paths for the website. Cloudflare adds the Preview URL to the pull request. Previews follow branches pushed to this repository. For a fork pull request, push a reviewed copy of its branch here.

The production build also needs `HUGO_PARAMS_FORMACTION` (the contact Worker's HTTPS `/contact` URL) and `HUGO_PARAMS_TURNSTILESITEKEY` (the production widget's public sitekey). Leave these unset in Previews Base: previews show the website with an unavailable contact form and cannot send real mail. Deployment credentials stay in Cloudflare Builds, and mail secrets stay in the contact Worker.

Leave Previews disabled for `pyronear-contact`. Both Workers deploy on each push to `main`.

The custom domains are declared in `wrangler.toml`: `pyronear.org` is the public address, and `website.pyronear.org` stays attached during the transition. Before changing domains, update `hugo.toml`, the website route, the contact Worker's allowed origins, and the Turnstile widget hostnames. The contact Worker already allows both `website.pyronear.org` and `pyronear.org`.

## Contact form

The form uses Managed Cloudflare Turnstile and the Worker in `worker/` to validate requests before sending through Cloudflare Email Sending. Browser email validation is native HTML; CAPTCHA rendering, expiry and challenge retries are handled by Turnstile. The Worker also validates fields, checks the token's hostname and `contact` action, and limits attempts to 5/minute/IP (per Cloudflare location).

Mail goes from `forms@pyronear.org` to `inquiries@pyronear.org`, with the visitor in `Reply-To`, `[Contact form]` before the subject, and only the message in the body. Keep the recipient as a shared team inbox with clear reply ownership. For a Google Group, allow the external sender and preserve the visitor's Reply-To. No automated copy goes to the visitor and no spreadsheet entries are created.

1. In the Pyronear Cloudflare account, open **Compute → Email Service → Email Routing → Destination Addresses** and add `inquiries@pyronear.org`. Open Cloudflare's message in the shared inbox, select **Verify email address**, and confirm the dashboard shows it as verified. This is an account-level destination. In **Email Sending → Onboard Domain**, select `pyronear.org` and review the records for `cf-bounce.pyronear.org`. Keep Google's root MX and SPF records and the existing DMARC policy. See [destination verification](https://developers.cloudflare.com/email-service/configuration/destination-addresses/) and [sender setup](https://developers.cloudflare.com/email-service/get-started/send-emails/).
2. Create a Managed Turnstile widget with both `website.pyronear.org` and `pyronear.org` in its hostname allowlist before deployment. Keep it aligned with `ALLOWED_ORIGINS` in `worker/wrangler.toml`. Production widgets should exclude localhost and preview domains; the existing local test widget is separate. Check the rate-limit namespace ID is unused by other Workers in the account.
3. For initial setup or a manual deploy, run these commands from the repository root in the Pyronear Cloudflare account:

```sh
pnpm run contact:test
pnpm run contact:check
pnpm run wrangler login
pnpm run wrangler --cwd worker secret put TURNSTILE_SECRET_KEY
pnpm run contact:deploy
```

4. Set the production Cloudflare build variables described above. Store production keys named `*_SECRET_KEY` only as Worker secrets. Keep their values out of website code and Git. Local/preview builds without public form configuration show an unavailable form.
5. After deploying, submit the form at `pyronear.org`. Confirm delivery, authentication (SPF, DKIM and DMARC), the visitor's Reply-To, and rejection of reused CAPTCHA tokens. After confirming delivery, retire the Resend Worker secret and any DNS records used solely by this form. Disable any old Google Apps Script web deployments that can send contact mail and preserve the old Sheet as history.

Failed submissions preserve the form and require a fresh CAPTCHA token. Unchanged manual retries reuse the same request ID. A Durable Object coordinates retries and keeps a fingerprint of each accepted message for 24 hours. If Cloudflare accepts an email but the Worker fails before recording acceptance, a retry can send a duplicate. Application logs exclude visitor addresses, messages, IPs and secrets. Tests mock the external services and send no email.

For a manual local test with simulated delivery, use a separate real widget restricted to `127.0.0.1`. Store `TURNSTILE_SECRET_KEY` in the ignored `worker/.dev.vars` file (permissions `600`) with `ALLOWED_ORIGINS="http://127.0.0.1:14137"`. From the repository root, run `pnpm run wrangler --cwd worker dev --local --ip 127.0.0.1 --port 14138 --inspector-port 14139`. Restart after credential changes. Set `HUGO_PARAMS_FORMACTION=http://127.0.0.1:14138/contact` and `HUGO_PARAMS_TURNSTILESITEKEY` to the public sitekey, then run:

```sh
hugo server --bind 127.0.0.1 --port 14137 --baseURL http://127.0.0.1:14137 --disableFastRender
```

Open `http://127.0.0.1:14137/#contact-form` in a regular browser. Wrangler [simulates and logs delivery](https://developers.cloudflare.com/email-service/observability/local-development/sending/), so use test data. Automated UI tests should use [Turnstile test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) and a simulated email binding.
