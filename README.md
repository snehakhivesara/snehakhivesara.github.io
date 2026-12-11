# Sneha Khivesara (AngularJS version) — Resume Website

A fast, minimal, single-page resume site. Plain HTML, CSS and JavaScript — no framework, no dependencies, nothing to install to view it.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The website (generated from `content.js`) |
| `assets/style.css` | All styles — light and dark theme, responsive, print |
| `assets/main.js` | Small extras: copy-email button, active nav link |
| `Sneha_Khivesara_AngularJS_Resume.pdf` | Downloadable resume PDF (linked from the nav and Contact) |
| `content.js` | **All resume text lives here** — edit this file to update the site |
| `build.js` | Regenerates `index.html` and `resume.html` from `content.js` |
| `resume.html` | Printable A4 resume, used to create the PDF |

## Run locally

Opening `index.html` directly in a browser works. For the PDF download to behave exactly as it will online, use a tiny local server from inside this folder:

```bash
# Option A — Python (already on most Macs/Linux)
python3 -m http.server 8000

# Option B — Node.js
npx serve .
```

Then open <http://localhost:8000>.

## Update your content

1. Open `content.js` and edit the text. Anything left as `""` or `[]` is hidden automatically.
   - Look for `TODO` comments: **email, LinkedIn, GitHub, education years and Hurix bullets** still need filling in.
2. Rebuild (needs [Node.js](https://nodejs.org) 16+):
   ```bash
   node build.js
   ```
3. Refresh the browser.

## Updating the PDF

After `node build.js`, regenerate the PDF from `resume.html` so the site and PDF always match.

**Easiest:** open `resume.html` in Chrome or Edge → Print (Ctrl/Cmd + P) → Destination "Save as PDF", Paper A4, Margins "Default", **untick "Headers and footers"** → save as `Sneha_Khivesara_AngularJS_Resume.pdf` in this folder (replace the old one).

**Command line (Chrome installed):**
```bash
# macOS
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer --print-to-pdf=Sneha_Khivesara_AngularJS_Resume.pdf resume.html
# Windows (PowerShell)
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless --no-pdf-header-footer --print-to-pdf=Sneha_Khivesara_AngularJS_Resume.pdf resume.html
# Linux
google-chrome --headless --no-pdf-header-footer --print-to-pdf=Sneha_Khivesara_AngularJS_Resume.pdf resume.html
```

## Deploy online (free options)

The site is static, so upload this folder as-is. `content.js`, `build.js`, `resume.html` and this README are harmless to publish, but you may leave them out.

**Netlify (drag and drop, ~1 minute)**
1. Go to <https://app.netlify.com/drop>.
2. Drag this whole folder onto the page. You get a live URL immediately.
3. Site settings → Change site name, e.g. `sneha-khivesara.netlify.app`.

**GitHub Pages**
1. Create a new public repository (e.g. `sneha-resume`) and upload the contents of this folder (so `index.html` is at the top level).
2. Repository → Settings → Pages → Source: "Deploy from a branch", Branch `main`, folder `/ (root)` → Save.
3. Your site appears at `https://<your-username>.github.io/sneha-resume/` within a minute or two.

**Vercel**
1. Push the folder to GitHub, then at <https://vercel.com/new> import the repository.
2. Framework preset: "Other". No build command, output directory `.` → Deploy.

**Custom domain:** all three let you attach your own domain (e.g. `snehakhivesara.dev`) under their Domains settings.

After deploying, put the live URL into `siteUrl` in `content.js` and rebuild — this adds a canonical link for search engines and puts the URL on your PDF.
