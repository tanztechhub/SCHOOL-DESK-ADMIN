# Deploying the control panel (Cloudflare)

This repository builds static files only. It talks to the School Desk API (the SERVER repository)
at the address in `VITE_API_URL`, which is fixed into the build.

| Where | `VITE_API_URL` |
| --- | --- |
| Local (`npm run dev`, opens http://localhost:5174) | not needed: defaults to http://localhost:3000 |
| Production | `https://api.scholarmanagement.app` |

## Cloudflare (Workers, connected to this GitHub repository)

1. Cloudflare dashboard → Workers & Pages → Create → Import a repository → this repo.
2. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
3. Build variables: `VITE_API_URL=https://api.scholarmanagement.app`.
4. `wrangler deploy` creates `admin.scholarmanagement.app` from the custom domain in `wrangler.jsonc`.

The API's `ADMIN_ORIGIN` must be exactly `https://admin.scholarmanagement.app`, or it will
refuse the control panel's calls. See SERVER/DEPLOY.md.

## Manual deploy

```bash
VITE_API_URL=https://api.scholarmanagement.app npm run build
npx wrangler deploy
```
