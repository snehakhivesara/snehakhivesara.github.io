# Put both resume sites online with GitHub Pages (free)

This folder is ready to publish as-is. It holds both versions:

| Version | Folder | Live address after publishing |
|---|---|---|
| AngularJS (main) | this folder | https://snehakhivesara.github.io/ |
| Angular | `angular/` | https://snehakhivesara.github.io/angular/ |

Both PDF resumes already link to these addresses, so the "Portfolio" link in each PDF works as soon as the site is live.

## Steps (about 5 minutes, all in the browser)

1. Sign in to GitHub as **snehakhivesara**.
2. Create a new repository named exactly **`snehakhivesara.github.io`** (Public). The name must match your username — that is what gives you the short address.
3. On the new repository page, click **"uploading an existing file"**.
4. Drag in **everything inside this folder** (including the `angular` and `assets` folders), so `index.html` sits at the top level of the repository. Click **Commit changes**.
5. Go to **Settings → Pages**. Under "Build and deployment", Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)** → Save.
6. Wait 1–2 minutes, then open https://snehakhivesara.github.io/.

Tip: on GitHub's upload page, a hidden file called `.nojekyll` may not be dragged in. That's fine — the site works without it.

## Prefer a different address?

If you use Netlify, Vercel or your own domain instead, change `siteUrl` in `content.js` (in this folder **and** in `angular/content.js`), run `node build.js` in each folder, and regenerate both PDFs (see README.md) so the Portfolio link in the PDF points to the new address.
