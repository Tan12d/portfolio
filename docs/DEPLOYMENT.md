# Deployment

- **Live URL:** https://tanmoydas.runs-on.dev
- **Hosting platform:** Vercel (Hobby plan), deployed from GitHub. No deploy workflow is needed: Vercel builds every push to `main` for production and every pull request as a preview. `.github/workflows/ci.yml` still runs the type check, lint and build on GitHub.

## 1. Put the portfolio in its own GitHub repository (one time)
Today git's root is the whole user folder (`C:/Users/User`, remote: an unrelated AWS CodeCommit repo), so Vercel can't import the portfolio on its own.
1. Create an empty **private or public** repository on GitHub (no README), e.g. `portfolio`.
2. In `C:/Users/User/Desktop/Portfolio`, start a fresh repository and push it:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/<you>/portfolio.git
   git push -u origin main
   ```
   `.gitignore` already keeps `.env` and `.env*.local` out (plus `node_modules`, `.next` and test output); `.env.example` is committed on purpose. Check `git status` before the first commit that no `.env` file is listed.

## 2. Import the project in Vercel
1. vercel.com → sign in with GitHub → **Add New… → Project** → import the repository.
2. Framework preset: **Next.js** (detected). Leave build command, output directory and install command on their defaults.
3. Node.js version: Project → Settings → **Build and Deployment** → Node.js Version **22.x** (matches `.nvmrc`).
4. Add the environment variables (next section) **before** the first deploy, then **Deploy**.

## 3. Environment variables
Project → Settings → **Environment Variables**. Add each name from `.env.example`; values come from your local `.env`. Tick **Production** and **Preview** (Preview can use the same keys).

| Variable | Note |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://tanmoydas.runs-on.dev`, or the sitemap and links point at localhost |
| `GROQ_API_KEY` | chatbot |
| `RESEND_API_KEY`, `CONTACT_EMAIL` | contact form email |
| `FIREBASE_PROJECT_ID`, `FIREBASE_API_KEY` | guestbook and visit counts |
| `WAKATIME_API_KEY` | dashboard coding time |
| `LISTENBRAINZ_USERNAME` | now playing |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `NEXT_PUBLIC_UMAMI_SRC` | analytics (add your live domain in Umami too) |
| `SLACK_WEBHOOK_URL` | Slack alerts |
| `DAILY_DEV_TOKEN` | daily.dev card on /developer |

`NEXT_PUBLIC_*` values are baked in at build time: after changing one, redeploy. Every feature degrades gracefully when its key is missing (see [ENVIRONMENT.md](ENVIRONMENT.md)).

## 4. Domain
1. Project → Settings → **Domains** → add `tanmoydas.runs-on.dev`.
2. Vercel shows the DNS record to create: a `CNAME` to the project's own target (`<hash>.vercel-dns-017.com`; copy the exact value from the Domains tab rather than using `cname.vercel-dns.com`). `runs-on.dev` is a free subdomain registry: sign in with GitHub (Tan12d) at https://runs-on.dev/manage, set the record type to CNAME, paste the target and save (it commits `domains/tanmoydas.json`; DNS follows within seconds). If Vercel also asks for a `TXT` verification record, add it as a `subdomains` entry (`_vercel`), not as a second top-level record, since a CNAME must stand alone. HTTPS is issued automatically once it resolves. Until this is set, the name has no records and runs-on.dev serves its own profile page, so shared links show runs-on.dev's title and banner instead of this site's preview image.
3. After it's live, submit `https://tanmoydas.runs-on.dev/sitemap.xml` in Google Search Console.

## Build locally (optional check)
```bash
npm ci
npm run build   # stop `npm run dev` first
npm run start
```
Static export isn't possible: the site needs server API routes.

## Docker (optional, self-hosting)
Vercel ignores all of this. Use it to run the production build in a container, locally or on any server.

- **Files:** `Dockerfile` (3 stages: install, build, slim runtime running `node server.js` as the non-root `node` user, with a health check), `.dockerignore` and `compose.yaml`.
- **Standalone output:** `next.config.ts` switches to `output: "standalone"` only when `DOCKER_BUILD=1`, which the Dockerfile sets. Vercel and `npm run build` are unchanged.
- **Run:** `docker compose up --build`, then open http://localhost:3000. Another port: `PORT=3500 docker compose up --build`.
- **Secrets** are read from `.env` when the container starts (`env_file`). `.dockerignore` keeps every `.env*` file out of the image, so nothing secret is baked in. A missing key turns its feature off, as with `npm start`.
- **`NEXT_PUBLIC_*`** values are compiled into the browser bundle, so they are build arguments: compose takes them from your shell or `.env`. `NEXT_PUBLIC_SITE_URL` defaults to `http://localhost:3000` in compose and to the live domain in a bare `docker build`. Change one, rebuild.
- **Plain Docker:** `docker build -t tanmoy-portfolio .` then `docker run -p 3000:3000 --env-file .env tanmoy-portfolio`.
- **Limits:** the rate limiters and Slack throttles are in memory per container, as on Vercel per instance. The image includes `sharp` for image optimisation.

## Release checklist
- [ ] CI is green on the commit (type check, lint, build)
- [ ] Environment variables set in Vercel (Production and Preview)
- [ ] Check the preview deployment of the pull request before merging
- [ ] Smoke test after deploy: home, contact form, guestbook, dashboard, /developer, /uses, chatbot
- [ ] `/sitemap.xml` and `/robots.txt` show the live domain

## Known limits on Vercel
- The in-memory rate limit (`src/lib/rate-limit.ts`) counts per server instance, and Vercel runs several short-lived ones, so limits are looser than on one server. Move it to a shared store (e.g. Upstash Redis) if the contact form or chatbot gets abused.
- Hobby plan quotas (image optimisations, function duration, bandwidth) are shown under Project → **Usage**.

## Rollback
Vercel keeps every deployment. Project → **Deployments** → pick the last good one → **⋯ → Instant Rollback** (or **Promote to Production**). Then fix forward with a new commit.

## Slack alerts for deploys and code
The site's own alerts (contact, guestbook, resume, chatbot, server errors) use `SLACK_WEBHOOK_URL`. Deploy and repo alerts are set up in each service instead, with no code:

**Vercel deploys and errors**
1. Vercel dashboard → **Integrations** → search **Slack** → **Add Integration**, pick your team and the portfolio project.
2. Authorize Slack and choose a channel (for example `#portfolio`).
3. Pick the events: deployment created, ready, failed (and promoted to production). Failed deploys are the ones worth keeping on.
4. Optional: Project → Settings → **Notifications** to adjust which deploy events reach you.

**GitHub pushes and pull requests**
1. Install the **GitHub app for Slack** (slack.com/apps → GitHub), sign in to GitHub when asked.
2. In your channel, run `/github subscribe <owner>/<repo>` (defaults: issues, pulls, commits, releases, deployments).
3. Trim it with `/github unsubscribe <owner>/<repo> issues` and similar, or add `reviews` / `comments`.
4. CI results arrive too once `.github/workflows/ci.yml` runs in that repo (`/github subscribe <owner>/<repo> workflows:{event:"push"}`).

Both need the portfolio in its own GitHub repository (step 1 above).
