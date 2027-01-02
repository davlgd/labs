# davlgd tech blog

> **Requires [Verne](https://github.com/davlgd/Verne)** and the
> [`chroma`](https://github.com/alecthomas/chroma) command-line binary on
> `$PATH`.

Labs is a static journal built with [Verne](https://github.com/davlgd/Verne)
and hosted on [Clever Cloud](https://www.clever-cloud.com). The
[Atelier theme](themes/atelier/) pairs six illustrated reading lists with
a chronological journal and a searchable archive.

## Stack

- **Generator**: [Verne](https://github.com/davlgd/Verne) — single binary, V
  language, mini-Tera template DSL, dual V/HTML shortcode model
- **Theme**: `atelier` (lives in `themes/atelier/`)
- **Content**: Markdown in `content/posts/` with `pubDatetime` frontmatter
- **Projects page**: data fetched from the GitHub API at build time
- **No JS framework**, no tracking, no analytics

## Local development

```bash
verne server      # dev server (rebuilds on first run, then serves ./public/)
verne build       # build for production
```

The site is then available at `http://localhost:1313`.

## Configuration

Site-wide config lives in [`verne.yaml`](verne.yaml):

- `params.handle`, `params.tagline`, `params.about` — site identity
- `params.socials` — links rendered in the footer
- `params.author` — name + Twitter/Bluesky handles for SEO meta
- `params.githubUser` / `params.projectsTopic` — projects page data source
- `params.defaultOgImage` — fallback OpenGraph image
- `params.themeColor` — accent color (also used by mobile browsers)

The theme uses the author and social settings from `verne.yaml`.
The editorial selections live in the theme, as described below.

## Host as a static website on Clever Cloud

You'll need a Clever Cloud account to access
[the Console](https://console.clever-cloud.com) or use the CLI,
[Clever Tools](https://github.com/CleverCloud/clever-tools):

```bash
npm i -g clever-tools
clever login
```

Create a static application:

```bash
clever create -t static
```

Commit your changes, then deploy:

```bash
git add -A && git commit -m "your commit message"
clever deploy
```

### From GitHub

Linking your GitHub account to Clever Cloud enables automatic deployment
after each push on a specific branch (this is how this blog is published).

## Repository layout

```
.
├── content/
│   ├── about.md
│   ├── plates.md
│   ├── projects.md             # data-driven from GitHub API
│   ├── search.md
│   └── posts/
│       └── *.md
├── static/
│   ├── images/                 # post images served at /images/
│   └── og-default.png          # OpenGraph fallback
├── themes/atelier/             # the custom theme
│   ├── assets/                 # CSS + JS (bundled & fingerprinted at build)
│   ├── static/fonts/
│   └── templates/              # Verne mini-Tera templates
├── clevercloud/cron.json       # scheduled rebuild trigger
├── verne.yaml                  # site config
└── README.md
```

## Atelier

The theme follows the browser's color preference on first visit. The
header button saves an explicit light or dark choice. The reading view
uses Chroma tokens, numbered sections and code controls for wrapping,
copying and expanding snippets. The archive can link to individual
lines of code. Use `⌘K`, `Ctrl+K` or `/` to search.

Verne renders the articles, lists, metadata, feeds and project fallback
on the server. JavaScript enhances those pages. Keep post permalinks
stable when editing the illustrated index in `themes/atelier/assets/js/app.js`.
The `plates` entries link each drawing to four articles. The `inlines`
entries pair a drawing with a word in the post. New posts appear on the
homepage and in the archive automatically. Illustrations are optional.
Keep the HTML fallback in `templates/partials/plates.html` in sync when
changing a reading list.

Verne supplies the repository list at build time. The projects page
combines that list with a dated local snapshot for languages, licenses
and last push dates. The snapshot, selected work and release notes in
`themes/atelier/static/atelier/projects.js` are maintained manually.
The previous theme remains under `themes/terminal-garden/`.

The [Tools directory](content/tools.md) lists online services independently
of GitHub. Add an entry to the `tools` front matter with its subdomain
(`id`), `name`, `category`, `summary` and optional `note`. Put matching
`<id>.svg` and `<id>-flat.svg` drawings in `themes/atelier/static/atelier/tools/`.
Verne renders all links at build time. Category filters and counts are
derived from the entries in the browser.
