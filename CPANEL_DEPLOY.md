# cPanel Deployment Guide (flycheck.me)

This project is a Vue + Vite frontend. Deploy it as static files.

## Production API

Set in `.env.production`:

```env
VITE_API_URL=https://flycheck.me/api
VITE_API_BASE_URL=https://flycheck.me/api
```

If your backend API is on another domain/subdomain, update these values and rebuild.

## Build

```bash
npm run build-only
```

`build-only` is used for deployment output in `dist/`.

## Upload to cPanel

Upload **everything inside** `dist/` to `public_html/`:

- `index.html`
- `.htaccess`
- `favicon.svg`
- `assets/`
- `Explain to make easy.pdf`

## Apache SPA Rewrite

The deployed `.htaccess` already includes Vue SPA fallback:

- existing files/folders are served normally
- all other routes are rewritten to `index.html`
- `/api` path is excluded from rewrite

## Do Not Upload

Do not upload source/dev files to `public_html/`:

- `src/`
- `node_modules/`
- `.git/`
- `.env.local`
- `package.json` and tooling files
