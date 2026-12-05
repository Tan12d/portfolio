# Product Requirements: Tanmoy Das Portfolio

## 1. Overview
- **Product:** the personal portfolio site of Tanmoy Das, a full stack developer and creative coder in Jamshedpur, India.
- **One line:** a fast, playful portfolio that shows the work and doubles as a showcase of front-end craft.
- **Type:** personal website (Next.js web app).
- **Live:** https://tanmoydas.runs-on.dev

## 2. Problem and goal
- Visitors (clients, recruiters, other developers) need to see quickly who Tanmoy is, what he builds and how to reach him.
- The site itself is proof of skill: interactions, motion and polish are part of the pitch, not decoration.
- **Primary goal:** turn visits into contact (the Contact form, socials, email).
- **Secondary goals:** show range (3D, WebGL, motion, sound, AI chat), keep it fast and accessible.

## 3. Target users
| Who | Needs |
|---|---|
| Potential clients | Proof of quality, past projects, an easy way to get in touch |
| Recruiters | Skills, experience, links to GitHub and LinkedIn |
| Fellow developers | Interesting interactions and how they were built (blog, terminal, gesture lab) |

## 4. Pages (each is a route in `src/app`)
| Route | What it is |
|---|---|
| `/` | Hero with mascot, ASCII torus, tech tapes, selected work, testimonials |
| `/about` | Profile, magnetic spotlight marquee (Design / Build / Ship), timeline, 3D globe |
| `/projects` | Project cards |
| `/gallery` | Generative art gallery |
| `/blog`, `/blog/[slug]` | Posts from `content/blog/*.md` |
| `/dashboard` | Flip board, WakaTime coding stats, website-visit chart, GitHub activity terrain with year picker |
| `/games` | Small games |
| `/gestures` | Gesture Lab: move 3D objects with your hands via webcam (MediaPipe, in-browser) |
| `/terminal` | Neo-brutalist interactive shell |
| `/guestbook` | Poster-style sign form; messages shown as a pile of airmail envelopes |
| `/quotes` | Quotes |
| `/contact` | Desi-maximalist contact form, 3D lanyard badge, keycap social links, Jamshedpur map, Bloom QR |
| `/explore` | Every page in one bento grid |
| `/privacy` | What is collected and why |

Site-wide: first-visit intro (glass key + photo loader), liquid-metal navbar, dock, Ctrl K search, chatbot + chat pet, squishy cursor, sound and music, page transitions, animated favicon, footer (now playing, keycap socials, carbon footprint, Jamshedpur clock and weather).

## 5. Core features and acceptance criteria
- **Contact form:** validates name (≥2), email, message (10–2000); sends via Resend; shows a toast; no data in the URL even before JS loads (`method="post"`).
- **Guestbook:** name ≤40, message ≤280; stored in Firestore `guestbook`; public.
- **Chatbot:** answers about Tanmoy from `site` data (Groq); plain-text replies.
- **Dashboard:** WakaTime stats (last 7 days), visits chart, GitHub contributions by year.
- **Optional features stay off cleanly** when their keys are missing (no broken UI).

## 6. Non-goals
- No user accounts or logins.
- No CMS; content lives in code and Markdown.
- No tracking cookies or third-party analytics (visits are counted anonymously in-house).

## 7. Constraints
- Must stay fast despite heavy visuals: lazy-load 3D/WebGL, pause off-screen animation.
- Must respect `prefers-reduced-motion` and keyboard/screen-reader use.

## 8. Open questions
- Success metrics are not defined (e.g. contact messages per month).
- About-page timeline still has `{{placeholder}}` entries in `src/data/site.ts`.

## 9. Definition of done
- [ ] Works in dark and light mode, desktop and phone
- [ ] Reduced-motion and keyboard paths work
- [ ] `npx tsc --noEmit` passes
- [ ] Checked in the browser
- [ ] Relevant docs in `/docs` updated
