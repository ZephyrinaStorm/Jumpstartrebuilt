# JumpStart Reboot — HTML, styles.css and JavaScript

The complete website uses plain HTML, one `styles.css` file, and browser JavaScript. C#, .NET and build tooling are no longer required. The logo, banner artwork, 2009-inspired design, all nine pages, 509-entry archive catalog, project information, support address, and community links are preserved.

## Clean page addresses

Every page lives in a directory containing `index.html`. Visitors follow directory links, so addresses look like `/games/` rather than `/projects.html`. No client-side router or rewrite rule is required on hosts that serve directory index files. Direct visits and browser refreshes work.

| Page | Address | File to edit |
| --- | --- | --- |
| Home | `/` | `public/index.html` |
| Games | `/games/` | `public/games/index.html` |
| History | `/history/` | `public/history/index.html` |
| Gallery | `/gallery/` | `public/gallery/index.html` |
| Community | `/community/` | `public/community/index.html` |
| Setup guide | `/guide/` | `public/guide/index.html` |
| FAQ | `/faq/` | `public/faq/index.html` |
| Support | `/support/` | `public/support/index.html` |
| Project info and credits | `/project-info/` | `public/project-info/index.html` |

A trailing slash is normal for a directory-based address. The files still use HTML; the `.html` extension is omitted from navigation links and displayed page addresses. Old root addresses such as `/projects.html` forward to the matching directory. On a static host the forwarding page uses JavaScript or a meta refresh; with the included Node server it uses an HTTP 301 redirect. The Node server also redirects explicit `/games/index.html` addresses to `/games/`.

## Bot-Hosting or local Node.js hosting

Upload the entire package, preserving the `public` folder. Use Node.js 22 or newer.

Startup command:

```sh
npm start
```

There is no install or build step, and no third-party npm dependencies. The server uses `SERVER_PORT`, then `PORT`, then 3000, and binds to `0.0.0.0`. Locally open http://localhost:3000 . On a hosting panel use the public address and assigned port supplied by that provider.

Only the `public` folder is served. Project scripts, configuration, tests and hidden files are not exposed by this server. Unknown page addresses return 404; they do not silently load the homepage.

For PowerShell on Windows 11, if npm.ps1 is blocked, use `npm.cmd start` instead.

## GitHub Pages or another static host

1. Extract the ZIP.
2. Upload **the contents of `public/`** to the repository root or your host's public document root. Keep all page folders together with `styles.css`, `site.js`, `catalog.js`, and `assets/`.
3. For GitHub Pages, select your uploaded branch and root folder as the Pages source. Enterprise Server requires Pages to be enabled by your administrator.
4. Use the address supplied by your host. Configure your personal domain in that host's settings when ready.

For a host with a publish-directory setting, choose `public`. No build command is needed. Node.js is optional on static hosting. Relative links support both a custom domain and GitHub Pages repository subpaths, such as `username.github.io/repository/games/`.

Do not upload the parent project as-is to a GitHub Pages root unless you also configure Pages to publish `public`. Uploading the *contents* of `public` is the simplest manual approach.

## Edit the site

- `public/styles.css`: all styling, including the existing adventure theme.
- `public/site.js`: mobile menu, gallery lightbox, back-to-top button and legacy section bookmarks.
- `public/catalog.js`: live archive search, category filtering and pagination.
- `public/assets/`: unchanged logo, banner and game screenshots.
- Page `index.html` files: page text, navigation, credits, downloads and archive entries.
- `server.mjs`: optional Node.js host, clean redirects and port handling.

Use `../styles.css` and `../assets/...` from nested pages; the homepage uses `./styles.css` and `./assets/...`. Keep navigation links pointed to folders, not HTML filenames. Use the local server or a static host to preview folder links, rather than opening files through `file://`.

The support email remains jumpstarttrilogy@gmail.com. Existing external game downloads, archive entries and Discord invites are retained. No live website, DNS record or deployment was changed by this package.

## Verification

Run:

```sh
npm test
```

Tests start their own temporary Node server. They check all nine routes, local links and assets, direct page requests, redirects, the 509 catalog entries, standalone notices, community invites, HEAD requests, missing pages and private-file handling.
