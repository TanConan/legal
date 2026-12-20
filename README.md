# Legal

Imprint and privacy policy for all of my projects, in English and German, at [tanconan.github.io/legal](https://tanconan.github.io/legal/). Vue 3, Vite and TypeScript, built like [Dynamic Sheets](https://github.com/TanConan/dynamic-sheets).

| Page           | Address                                    |
| -------------- | ------------------------------------------ |
| Overview       | `https://tanconan.github.io/legal/`        |
| Imprint        | `https://tanconan.github.io/legal/imprint` |
| Privacy policy | `https://tanconan.github.io/legal/privacy` |

The language follows the browser; `?lang=de` or `?lang=en` picks one, and the header switches it. Every project has its own section on the privacy page, `/legal/privacy#<project-id>`, so its footer can link straight to it.

## Personal data

The operator's name, address and contact details are **never in the repository**. They are read at build time from `OPERATOR_*` environment variables – the repository's secrets in CI, `.env.local` on your machine (see `.env.example`) – by `plugins/operator.ts`, which encodes them with a fresh key per build. The pages show them only after the visitor presses **Show contact details**, so bots that read the pages or scripts without clicking do not find them. This keeps scrapers away; it is not encryption.

`pnpm build` fails while a required value is missing, so placeholders are never deployed; `pnpm dev` and the tests show placeholders instead.

## Adding a project

1. Add it to `src/content/projects.ts`: `id`, `name`, `url`, `description` (en and de) and the `services` it uses.
2. If it processes data in a way none of `src/content/services.ts` describes (another host, analytics, a login, an external API, fonts from a CDN …), add a service: its link URLs in `services.ts`, its texts under `services.<id>` in both locales. The tests check that every service has texts and links in every language. The overview says no analytics, tracking or advertising are used – change it if a project ever does.
3. Set `updated` in `src/content/site.ts` to today.
4. In the project, link the footer to `https://tanconan.github.io/legal/imprint` and `https://tanconan.github.io/legal/privacy#<project-id>`.

## Development

Requires Node 24 and pnpm.

```sh
pnpm install
cp .env.example .env.local   # optional: your details instead of placeholders
pnpm dev
```

| Command           | Purpose                                          |
| ----------------- | ------------------------------------------------ |
| `pnpm dev`        | Dev server with hot reload                       |
| `pnpm test`       | Run unit and component tests                     |
| `pnpm type-check` | Type-check with `vue-tsc`                        |
| `pnpm lint`       | Lint with oxlint and ESLint                      |
| `pnpm format`     | Format with Prettier                             |
| `pnpm build`      | Type-check and production build (needs the data) |

## Deployment

Pushes to `main` are tested, built and deployed to GitHub Pages. The build copies `index.html` to `imprint.html`, `privacy.html` and `404.html`, so every page loads directly and unknown paths show the app's not-found page. The site is built for the path `/legal/` (`base` in `vite.config.ts`), so it works only there; to move it to a domain of its own, set `base` to `/`, add the domain under **Settings → Pages** and update the links in the projects. One-time setup:

1. Under **Settings → Secrets and variables → Actions → Secrets**, add `OPERATOR_NAME`, `OPERATOR_STREET`, `OPERATOR_POSTAL_CODE`, `OPERATOR_CITY` and `OPERATOR_EMAIL`; optionally `OPERATOR_PHONE` and `OPERATOR_COUNTRY` (ISO code, `DE` when not set).
2. Under **Settings → Pages**, set the source to **GitHub Actions** and leave the custom domain empty.
