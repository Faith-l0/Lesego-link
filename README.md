# Portfolio QR and Share Setup

This static portfolio is ready for a stable public URL and QR-code sharing.

## Deploy to a permanent link

The recommended options are:

1. GitHub Pages
   - Push this project to a GitHub repository.
   - In the repo settings, enable GitHub Pages from the main branch.
   - Your site will be available at:
     `https://<your-username>.github.io/<repo-name>/`

2. Vercel or Netlify
   - Import the repo.
   - Deploy and use the generated production domain.
   - Optional: connect a custom domain such as `lesego.dev`.

## Use a custom domain for long-term sharing

For future employment and internship opportunities, a custom domain is best because it is easier to remember and looks more professional.

Example:

- `https://lesego.dev/`
- `https://www.lesego.dev/`

Set this up in GitHub Pages or Vercel by creating a `CNAME` record or using the custom-domain setting in the hosting dashboard.

## QR code behavior

The page includes a QR code and copy-link panel that dynamically generates a QR code from the current canonical URL. After deployment, it will automatically point to your live portfolio.

## Update the canonical URL

Before going live, edit the `link rel="canonical"` and `og:url` values in `index.html` to match your final public domain.

Example:

```html
<link rel="canonical" href="https://lesego.dev/" />
<meta property="og:url" content="https://lesego.dev/" />
```

## Test locally

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```
