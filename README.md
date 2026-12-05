# Jumpstart Games Trilogy — GitHub website

A complete static website rebuilt for manual upload to a new GitHub repository. It uses HTML, CSS and JavaScript only. No npm install, build command, API keys, Discord bot, database, or ChatGPT Sites hosting is required.

## Upload and host

1. Extract the ZIP on your computer.
2. Create your new GitHub repository.
3. Upload **the contents** of this folder, including the `assets` folder. `index.html` must be at the repository root, not inside another enclosing folder. Keep the asset filenames unchanged.
4. In repository **Settings > Pages**, select **Deploy from a branch**, choose **main** and **/(root)**, and save.
5. Open the address displayed by GitHub Pages once deployment finishes.

GitHub Enterprise Cloud supports GitHub Pages. On GitHub Enterprise Server, your enterprise administrator must make Pages available. If Settings > Pages is missing, ask your administrator to enable it. Creating a repository alone does not enable hosting.

There are fewer than 100 files in this package. If your upload interface skips `.nojekyll`, create an empty file with that name in the repository root using Add file > Create new file. Static filenames here do not depend on Jekyll features.

Official instructions:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Personal domain — connect after testing

No CNAME file or DNS changes are applied by this package. The existing live website is unchanged.

After the new Pages address works, add `jumpstartgamesproject.com` in the repository's Pages custom-domain settings. Follow the DNS instructions for your actual GitHub Enterprise Pages host. Enterprise Server can use an organization-specific Pages domain, so do not reuse the old ChatGPT Sites DNS records or guess GitHub.com targets for an enterprise appliance. Enable HTTPS when GitHub offers it.

## Pages and editing

- `index.html`: redesigned home page.
- `projects.html`: original disc/MMO download links and 509 archive software entries.
- `catalog.js`: local title search, category filtering and 24-entry pagination; no API required.
- `about.html`: expanded historical summary with source links.
- `gallery.html`: screenshot collection; click an image to enlarge it, use Previous/Next or arrow keys, and Escape to close.
- `team.html`: team roster and avatars.
- `community.html`: the three Discord communities.
- `guide.html`: installation guidance.
- `faq.html`: frequently asked questions.
- `support.html`: support email and existing optional PayPal contribution link.
- `styles.css`: shared responsive design.
- `site.js`: mobile menu, gallery viewer and Back to top button.
- `assets/`: images included from the original website.

Navigation and assets use relative paths, so the site works on both a repository Pages URL and a personal domain. Keep these paths relative when editing.

## Download and archive notes

Game binaries are not included in this ZIP. Existing links lead to their external hosts. The archive catalog is a snapshot of 509 software records fetched during the prior site update; it includes alternate editions, localized releases, samplers and other software, not 509 distinct games. Availability can change and these extra archive entries have not been tested.

The standalone World of JumpStart notice is retained: MarineLand and Adventure Land do not work; Future Land works but is laggy. The World of JumpStart and Math Blaster ZIP links use the existing HTTP host; some browsers may block those downloads. This website does not run Windows game files in the browser.

The artwork and original games retain their owners' rights. No new license for third-party artwork or game software is granted by this package.

## Local preview

Open `index.html` in a browser, or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`. The site has no server-side features.

## Validation performed

All local page/image/script links and fragment targets were checked, both JavaScript files passed Node syntax checking, and the catalog's required filters/pagination behavior was checked with a local DOM test harness. The ZIP contains no credentials, Sites manifest, repository history or game binaries. Browser visual verification was not performed for this export.
