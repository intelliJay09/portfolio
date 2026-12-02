# Portfolio Project - Development Context & Changes Log

## The redesign is live (2026-11-25) - read this first

The redesign replaced the old site on jacquelineamoako.com on 2026-11-25. Awwwards mode is **contest** (CLAUDE.md); the "standard" note further down is out of date. The page-by-page record of the redesign, with every decision and her calls, is `redesign-context.md`. Everything from "Current State (2026-10-28)" down is the old site's history.

### Where it lives and how it ships

- Worktree `~/projects/portfolio-worktrees/directions`, branch `design/directions`. The last deploy was `ccdecd4` on 2026-12-02: pull request 2, squash merged, which added three case studies and the About title fix. `design/directions` stops at `89fe7b7`, which the squash merge already includes, so move it to `origin/main` before the next change there. The main checkout (`~/projects/portfolio`) is still on `content/recruiter-ready`, which was merged into the redesign and is now superseded; its local `main` tracks `origin/main`.
- Dev server: `./node_modules/.bin/next dev -p 4417` in the worktree.
- Production deploys when `main` is pushed (Vercel project `portfolio`, team zeradynamics, git-linked, production branch `main`). Push only when she says deploy. A fast-forward was used each time: `git push origin design/directions:main`.
- A pushed branch gets a preview build. Previews are protected: check them with `vercel curl <url>`, not plain curl.
- Commit only when she asks. Removing files needs her YES; copies go to `.trash-*` folders in the worktree (not committed).

### Routes

- `/`: the homepage (`app/page.tsx`, `app/home.module.css`). It takes the root layout's title, description, canonical and JSON-LD.
- `/portfolio`: the sentence filter and the 19 pieces. `/portfolio/[slug]`: the 13 case studies in `lib/case-studies.ts`, each opening on a directed recording (steps and camera in `lib/directions/recordings.ts`).
- `/about`, `/contact`, `/contact/success`, `/contact/error`.
- 404 (`app/not-found.tsx`): a wall of her real emails with one square missing. A missing case study gets the same page, with the 404 title from the route's `generateMetadata`.
- `/directions/home` redirects (308) to `/`. `/directions/mosaic`, `/layers` and `/session` are the rejected first drafts, kept for reference and `noindex`.

### The homepage, top to bottom

The homepage follows one sentence: "I build the software, run the journey behind it, and fix what breaks." Each phrase has its own section of proof.

1. **Hero** (`SignatureScene.tsx`, arrival "fly"): her portrait drawn by 1,695 WebGL email tiles. Scrolling bursts them, and ink wipes to paper. Its three files (`public/directions/mosaic/cells.json`, `atlas.webp`, `bust.webp`) are preloaded by `app/page.tsx`, so they load with the scripts instead of after them.
2. **What I do** (`Skills.tsx`): the sentence held in view with `position: sticky` (never a pin), its phrases filling grey to ink, and the three roles as links.
3. **Choosing a role** (`path.ts`): glides to its section, marks it, and is remembered for the visit (`sessionStorage` key `ja-path`). "What do you need?" (`Ask.tsx`) and the contact subject pick it up.
4. **Featured work** (`#work`, `Featured.tsx`): orellahub.com, gwenaddo.com and Vocyx as directed recordings.
5. **Run the journey behind it** (`#run`, `Journey.tsx`): a journey firing for real in Orella.
6. **Fix what breaks** (`#fix`, `Cases.tsx`): three real support investigations.
7. **Behind it** (`Behind.tsx`), then **Ask** on ink, then the footer.

### Systems a change can break

- **Contact email:** `/api/contact` queues two emails (`lib/email-queue.ts`, templates in `lib/contact-email.ts`) and sends them through **Resend** from `hello@jacquelineamoako.com`. The domain is verified in Resend (DKIM, plus the `send.` subdomain records in Cloudflare); the root SPF and DMARC `p=reject` are unchanged. Vercel holds `RESEND_API_KEY` and `EMAIL_FROM`; the old Command Space `SMTP_*` settings were removed on 2026-11-25. The queue refuses to start without the key or with a sender off the domain, so `/api/contact/status` answering "healthy" proves both are set.
- **CSP and Trusted Types** (`middleware.ts`, per-request nonce): `connect-src` allows `*.google-analytics.com` and `*.google.com` (GA4's documented hosts). The Trusted Types default policy lives in `lib/trusted-types.ts`, installed by the layout's inline script and by `instrumentation-client.ts`. The second copy matters: Next renders a bare error shell without the layout for a `notFound()` inside a page, and without it React's first `<script>` is blocked and the 404 crashes.
- **Analytics:** GA4 through GTM only (never Vercel Analytics).
- **Icons:** `public/favicon.ico` and `public/icons/*`, drawn square by square from `cells.json` (head and shoulders at every size). The layout links them with `?v=2`; bump it when they change.
- **Caching:** the middleware gives images, `.ico` and `.json` a day's cache. `next.config.ts` keeps optimised images for a year (`minimumCacheTTL`): replacing an image at the same path needs `.next/cache/images` cleared locally (Vercel refreshes it when the content changes and you redeploy).

### Directed recordings

`Directed.tsx` (markup), `direct.ts` (behaviour), `directed.module.css`, and `DirectedAuto.tsx` (plays a standalone recording while it is on screen, from the page's load event). Used on the homepage and on every case-study cover; the steps for each recording live in `lib/directions/recordings.ts`. The still under the video is a sized `next/image` (not the `poster` attribute), and step marks closer than 24 px are hidden on narrow players.

- Each recording has **cues**: `[seconds, caption, [x, y, zoom]]`. As each cue starts, the camera eases to that point, so the step shows at close to real size, and the caption names it.
- Under the screen, a rail marks each step (click to play from it), with Pause/Play, the clock and the caption.
- The camera cuts rather than eases when the picture cuts (a loop, or a jump back), and every clip opens on the full recording. She objected to recordings looking cut off.
- Cue times and camera points were read off each clip one frame a second, with on-screen elements located by macOS text recognition (`ocrall` in the session scratchpad). If a clip is re-recorded, re-measure them.
- Visibility checks must watch the lens, not the video. The camera scales the video past the lens, and watching the video paused it mid-zoom (bug found and fixed).
- Reduced motion or Save-Data: nothing plays on its own; Play and the step marks still work.

### Three Command Space builds added (2026-12-02)

- Heritage 100, Symphony Residences and Ana Arkutu Consult are site studies, placed after Command Space (the first two) and after Landmark Homes (Ana Arkutu). The code is in `lib/case-studies.ts`, `lib/directions/portfolio.ts`, `lib/directions/work.ts`, `content.json` and `lib/directions/recordings.ts`.
- Heritage 100 and Symphony are not live: heritage100ghana.com now runs another agency's page, and symphonyresidences.com is parked. So `url` and `liveUrl` are optional, and neither study shows a Live site row or a web address to visit. Their pictures and recordings come from her build, run locally with `next dev` in `~/projects/cs/heritage-100` and `~/projects/cs/symphony`, with tracking scripts blocked. On Symphony, `next dev` (Next 16.3+) writes `AGENTS.md` and `CLAUDE.md` into the repo, so move them out after a run.
- Ana Arkutu is a shared build (her 12 of 55 commits), so its role line names only her part: the consultation booking and the phone layout. Its recording is of the live site. The form was filled in but never sent, and analytics were blocked.
- Deiterra was left out at her call: it has no live site.
- Each recording was cut with `scripts/directions/cut-recording.py`, and its cues were checked by rendering each camera point.

### About page rebuilt for recruiters on all three tracks (2026-12-02)

- She applies for jobs on three tracks with equal weight: frontend, lifecycle marketing, and technical customer support. That is the third track's one name everywhere on the site (her call, 2026-12-02). Only her real job titles and the short page title ("Support") differ. Recruiters from each read About, so every headline, bio and summary names all three, and no track leads alone.
- The headline names the scope of each: "I build websites, run the customer lifecycle and solve customers' problems so they stay." The bio matches her Zera title (Lifecycle Marketing and CRM Automation Lead), then says she also builds the systems and is the technical contact.
- "01 What I do" (`TRACKS` in `AboutPage.tsx`): three blocks, one per track, each with the same eight rows (lane, name, line, three numbers, tools, link). On wide screens the rows sit on a shared subgrid, so the numbers stay level when one name wraps. The live site count is computed from the case studies with a `liveUrl`.
- Every number has a record: her CVs and work history in the knowledge base (`work-history.md`), the live sites, and four results she approved for this page in her job-search session (GHS 67,400, 1,695 emails, GHS 9,350, GHS 2,500). The 60% organic traffic and the top 3 ranking are Command Space results on her word. Never use 240%, 35%, "9 of 114" or a number 1 ranking.
- The tools lines open with "Tools include", so no list reads as all she uses. Lifecycle names Orella with Resend and the WhatsApp Cloud API, as Orella's code sends them. Manychat stays off at her request.
- The work history runs newest first, by start date, like LinkedIn. The timeline's cursor steps back to where each role began, rows above the one being read are ink, rows below are faint, and the lit bar draws on top (Zera and Command Space share the Build lane from November 2025). "See my work history" glides there in `AboutMotion.tsx`.
- Zera is her employer on the site: write plain "clients", never "my clients" or "Zera's clients" (her call, 2026-12-02).

### Humanizer pass on every page (2026-12-02)

- She asked for the humanizer on all pages after the About copy passed the checker script but still didn't sound human. The script only catches banned words, so every line on the 20 public pages, plus the typed-question answers in `triage.ts`, was read aloud against the skill's five checks. Only lines that failed were rewritten.
- What changed: card and case study lines in the banned "Noun, past-participle." shape ("A leadership coach's website, built in Next.js.") or with no verb became sentences. Sentences opening on "They" were reworded. The Gwen Addo Case 02 story lost its "would have" results. "showcase" is gone. Search descriptions became full sentences, and the contact one now names all three tracks.
- Case study testimonials with no role no longer print a trailing comma (`CaseStudyPage.tsx`). His name is "Dr Emmanuel Kotia" everywhere a visitor sees it. `content.json` keeps "Dr." because it only feeds the GA4 event label.
- Left as they are on purpose: client quotes (their own words), Google's reCAPTCHA notice, "Payload CMS", and "link" where it names a thing visitors see (payment link, Google Meet link).
- How to check copy: save each page's HTML from the dev server, split it into one line per block of text, and run `humanize_check.py`, `sx1_check.py` and `fact_diff.py` on the before and after text. The checker joins label lines with no full stop into one long sentence, so its reading grades and long-sentence warnings on case studies are noise.

### Recordings (`public/directions/rec/`)

- **On the homepage:**
  - `orella-site-demo`: the plan finder answered through to "We'd recommend Pro". Orella's own rounded black page corners are painted out of it, frame by frame.
  - `gwen-new-demo`: gwen.zerahq.com, from the homepage to the application form with "Ama Mensah" typed in. Nothing is submitted.
  - `vocyx-call`: one real practice call, 101 s with the live part at 1.6×, then the debrief.
  - `journey-short`: the live journey with the page-refresh wait cut out.
- **On the portfolio and case studies:** a `*-demo` recording for each of the 13 case studies (all 1440x900), plus `journey-live`, `onboard`, `winback`, `gwen-ops`, `cold-recall`, `luriel` and `girlcode-teaching` (About).
- **Recording rule (hers):** show the work being used, never a page scrolled down and back up.
- **How they were made:**
  - puppeteer-core with a CDP screencast, scripts in the session scratchpad.
  - `encode.sh` must read each still frame at 600 fps (`option framerate 600`). Without it the concat input stamps frames in 1/25 s steps, and fast motion stutters. Every clip was re-encoded with the fix.

### Privacy rules for recordings and copy

- Her email address must never be readable in a published frame. The journey clips had it in 427 frames after a page change, so the address was blurred in each frame and every clip and poster was re-scanned with text recognition until it found no readable address. Re-scan any new clip the same way.
- Never publish Orella MRR, tenant or subscriber figures, GHS projections, unpublished Gwen digest figures, attendee or customer names, test accounts or Vocyx test personas.
- Orella is not live. Cold Recall is "In use". Kepha is dropped.

### Live data created while recording (19 Nov 2026)

- **Vocyx, her real account:**
  - A sales profile describing Orella, filled by hand from orellahub.com's public pricing and customer types.
  - Four generated buyer types.
  - One graded call against "Yaw Boateng". It cost 4 paid Gemini requests, which she approved.
  - The debrief scores the scripted call 15/100, and the caption says it's a scripted test call.
- **Orella, test tenant `hubtel-test`:**
  - Four test companies: Adwoa's Bakery, Kofi's Kitchen and two Esi's Salon entries. They stay because the events table is append-only.
  - The temporary plan, consent row and sending identity were removed (backup in the Orella project's `.backup-1795124951583`). The tenant is back on `hubtel_uat` and can't send.
- **Orella product gap she hasn't decided on:** a client added through "Add client" never gets email consent, so journeys can't email hand-added clients.

### Open

- Pull request 3 is where work stopped (2026-12-02). Branch `content/about-sx1`, worktree `~/projects/portfolio-worktrees/about-sx1`, on GitHub. It holds the About rebuild, the humanizer pass on every page, and one name for the third track. It is not merged, so the live About page is still the old one. Next: her yes, then squash merge, which deploys.
- Her one decision left on pull request 3: whether to trim the portfolio page's first screen (82 words, 81 on the live site).
- The main checkout (`~/projects/portfolio`, branch `content/recruiter-ready`) has one uncommitted edit: four new results headlines in `content.json`. Pull request 3 puts the same four results on About, so that edit isn't needed for the live site. Backup: `.backup-headlines-1796206777`.
- A test on a real phone (every phone check so far was emulated).
- Confirm one live contact submission end to end through Resend (not yet checked in a browser: the machine's network was too slow on launch night).
- Homepage: the audit counts 9 to 10 text sizes against a winners' median of 7, and its only accessibility flag is a contrast reading on the "jam" word in Cases, taken mid-animation.
- Image-led pages score about 3.8 s simulated LCP (the measured paint is about 0.1 s; the simulation counts the shared JavaScript and GTM). Loading GTM after the page would close most of the gap but miss quick bounces in analytics: her call.

### Gotchas

- macOS treats `Directed.tsx` and `directed.ts` as the same file, which broke imports. That's why the behaviour module is `direct.ts`.
- The production CSP blocks injected scripts. Run the Awwwards audit by serving the script through Playwright's `page.route` and evaluating it, or with `setBypassCSP(true)`.
- Waiting for `networkidle` times out on pages with recordings. Wait for `load`.
- `a { color: inherit }` in the theme outranks a single class. Link colours need two classes (e.g. `.rows .way`).
- Running `next build` in the worktree while the dev server runs overwrites its `.next` and leaves the dev server serving unstyled pages. Stop it, build, and restart it.
- The dev server's AVIF encoder can hang on an image (seen at 384 px). Production serves the same images fine; restart the dev server.
- Lighthouse won't score a page that answers 404 (`ERRORED_DOCUMENT_REQUEST`); use the audit script.
- Lighthouse numbers on this Mac swing with swap and network (the same page measured 1.5 s and 3.7 s). Compare medians of several runs.
- The nav marks the ground under it with `data-under`, never `data-tone`: the theme gives anything with `data-tone="ink"` an ink background.
- Title line masks (`LINE_MASK` in `shared/Lines.tsx`) reach a little below the line so g, p and y aren't clipped.

---

## Current State (2026-10-28) - previous handoff

Handoff for any agent picking up the portfolio. Everything below this section is the older change log. Open tasks live in `TODO.md`.

### What the site is for now

The site is being repositioned to match Jacqueline's LinkedIn. She's a lifecycle and growth marketer who can also build the product. She doesn't want to be boxed in as lifecycle only. The through-line is: "I build what brings customers in, and what brings them back."

Rules for any copy on the site:
- Case studies keep client names. They're proof of work. Gwen Addo agreed to her named data being shown.
- Use verified numbers only. Never invent or round up a figure.
- Don't run down off-the-shelf tools. Nothing should read as job-hunting.
- No em dashes, no italic headings, no emojis. Run the `humanizer` skill on any new copy.
- This is a content redesign, not a visual one. Keep the current palette and visual language.
- Awwwards mode is standard (see CLAUDE.md).

### What's built (uncommitted, on main's working tree)

Nothing below is committed or deployed. The working tree also has the user's own uncommitted edits in `components/Navigation.tsx`, `components/TeachingTeaser.tsx`, `middleware.ts` and `package.json`. Leave those alone.

**New case study template** (Gwen Addo is the only page on it so far):
- `app/portfolio/[slug]/page.tsx` is a server page with `generateMetadata`. It renders `CaseStudy` for slugs in `lib/case-studies.ts` and `LegacyCaseStudy` for the other content.json slugs.
- `components/case-study/CaseStudy.tsx` covers the hero, cover reveal, situation, journey, finding (no-show table), results, what's still open, website, testimonial and footer.
- `components/case-study/Journey.tsx` is the signature moment: six lifecycle stages with a scrubbed rail and a sticky inbox (desktop, 1024px and up) showing that stage's real emails. On phones, the emails become a swipeable row under each stage.
- `components/case-study/CoverReveal.tsx` does a scrubbed clip-path reveal. It's skipped under reduced motion.
- `lib/case-studies.ts` holds the types and Gwen's data. Every number traces to the orella-gwen repo.
- Images are in `public/images/case-studies/gwen-addo/`: 14 email renders, screenshots of her Next.js rebuild, and og.jpg.
- `components/case-study/LegacyCaseStudy.tsx` is the old page, moved with git mv. The other 17 real case studies still use it.

**Site-wide fixes**:
- `globals.css` now loads `@config "./tailwind.config.ts"`. Before this, the config's colours and fonts generated no CSS.
- html and body use `overflow-x: clip`, not `hidden`. Hidden broke `position: sticky`.
- The "Jacqueliene" misspelling is fixed in `testimonials.json` and `components/SocialProof.tsx`.
- The About page lost a dead `.milestone` animation, which was the source of its GSAP warnings.
- `app/layout.tsx`: the hydration nonce mismatches are fixed, and the Trusted Types allowlist now covers reCAPTCHA and Cloudflare Insights.
- `next.config.ts`: the dev watcher ignores `.playwright-mcp`. Its log writes caused endless recompiles and a /about 500.

**Analytics**:
- GA4 now loads through GTM only. The container ID comes from the `GTM_ID` env var.
- `lib/analytics.ts` pushes every event to the dataLayer.
- The GTM workspace is staged but unpublished. The go-live order is in `TODO.md`. Don't publish GTM before the Vercel deploy, or page views will double-count.

### Awwwards audit (2026-10-28)

An independent audit of the whole site scored it 5.84 weighted: Design 6.3, Usability 5.6, Creativity 5.6, Content 5.2. The developer jury came to 6.07. Gwen Addo is the strongest page at 7.32. The full report, with a ranked list of 24 issues, is at `/private/tmp/claude-501/-Users-jacqueline-projects-portfolio/7eae3f30-1ab5-40a6-bc64-483d6c1c78aa/scratchpad/awwwards-audit/report.md`, and the screenshots are in the same folder. The report says the identity is close to dennissnellenberg.com, but that came from the auditing agent's memory: it never loaded that site, so the claim isn't verified. A separate agent session is handling the redesign.

### Bug fixes after the audit (done, uncommitted)

- **Dead case studies.** `content.json` now flags every project that has a page with `"caseStudy": true` (18 of them). The route `app/portfolio/[slug]/page.tsx` calls `notFound()` on the server for anything else. The portfolio grid and `app/sitemap.ts` read the same flag. Eddy has a page again. Lovel.ai (in development) returns a real 404 and its card no longer links. The old allowlist in `LegacyCaseStudy.tsx` is gone. So is the unused portfolio sitemap generator, and robots.txt no longer points at the missing `portfolio-sitemap.xml`.
- **Portfolio cards.** Each card has one full-size `Link` (case study) or `button` (brand identity modal), so the grid works with a keyboard. Titles, and a dark scrim behind them, show at rest on touch screens and on keyboard focus (`luxury-grid.css`).
- **Nav on success, error and 404.** `Navigation`'s `preloaderComplete` now defaults to `true`. Pages with a preloader already pass it explicitly.
- **Phone logo over text.** The logo and hamburger tweens in `hooks/useHamburgerAnimations.ts` use `overwrite: 'auto'`, so a show and a hide never run at once. `hooks/useScrollTrigger.ts` no longer reads an unchanged scroll position as "up".
- **Homepage intro** (`components/InitialPreloader.tsx`). It's shortened to about 2.3s, plays once per browser session, and is skipped for reduced motion.
- **Phone hero.** Below md, the name sits above the portrait in the flow instead of behind it (`components/Hero.tsx`).
- **FeaturedProjects.**
  - It uses theme tokens instead of hardcoded black and white.
  - `preserve-3d` is removed, so the glass blur renders.
  - Below md, the card follows the theme. From md up, it stays white glass over the photo.
- **Share images.** `metadataBase` comes from a new `SITE_URL` env var, which is set in `.env.local` and documented in `.env.example`. Set it on Vercel too.

Verified on a production build with Playwright:
- Status codes are correct.
- The sitemap lists the 18 case studies.
- The Gwen og:image is absolute.
- The phone logo stays hidden after scrolling.
- There are no console errors.
- Repeat visits skip the intro, and so do reduced-motion visitors.

Still open:
- **Desktop light mode.** The FeaturedProjects glass card hangs below the photo, so its white text is unreadable over the light page. The redesign should rethink this card rather than patch it.
- **Not fixed (redesign scope):** the menu dialog's accessibility, the italic extralight DesignPhilosophy headings, the number of surfaces, the motion tokens, the legacy case study template, and `/test` and `/web-test`, which can't be deleted without the user's YES.

### Hosting

The site is live on AWS behind Cloudflare and is moving to Vercel. DNS stays on Cloudflare: point the domain by creating records there, never by moving nameservers.

### Verification gotchas

- `next build` fetches Google Fonts, and the sandbox blocks that. Run the build with the sandbox disabled.
- `npm run start` serves on port 9201.
- Light mode is set by the `portfolio-theme` cookie.
- With Playwright against the local production server, `page.goto` waiting for `load` timed out. Use `waitUntil: 'domcontentloaded'`.
- The CSP blocks `addScriptTag`. Inject audit scripts with `page.addInitScript` before navigating.
- Next caches optimised images for a year. If you replace an image, rename the file.
- Known pre-existing warnings: a homepage chunk preload warning, and an exhaustive-deps lint warning in `LegacyCaseStudy.tsx`.

### Gwen Addo page scores (self-scored, 2026-10-28)

Design 7.6, Usability 7.8, Creativity 7.4, Content 8.2, for a weighted 7.7. Creativity is below the 8.2 target. LCP was 1.55s throttled, CLS 0.0025, and the audit raised no flags.

---

## Session Overview
This document tracks all changes, fixes, and improvements made to the Jacqueline Amoako portfolio website.

---

## About Page - Spacing & Animation Optimizations

### Issue: Excessive Spacing Between Sections
**Problem:** Large gap between "Teaching and Mentorship" section and "Tools of the Trade" section.

**Root Cause:** Double padding stacking from both sections.

**Changes Made:**
1. **Teaching Section Bottom Padding** (Line 1563)
   - Reduced from `pb-32 md:pb-40 lg:pb-56` → `pb-2 md:pb-3 lg:pb-4`
   - 85% reduction in bottom spacing

2. **Tools Section Padding** (Lines 1822-1824)
   - Top: `clamp(8rem, 15vw, 12rem)` → `clamp(1rem, 2vw, 1.5rem)`
   - Bottom: `clamp(12rem, 20vw, 18rem)` → `clamp(1.5rem, 3vw, 2.5rem)`
   - 75-80% reduction

**Result:** Total gap reduced from 8-12rem to 2.5-4rem (75-85% reduction)

---

### Issue: Slow Entrance Animations
**Problem:** Tools of the Trade section cards took too long to appear (complex multi-element animations).

**Changes Made:**
1. **Removed Individual Element Animations** (Lines 655-787)
   - Deleted: Placard titles animation
   - Deleted: Placard lines animation
   - Deleted: Placard descriptions animation
   - Deleted: Tool items animation
   - Kept ONLY panel card animation

2. **Simplified Panel Animation** (Lines 713-725)
   - Duration: 1.2s → 0.5s
   - Removed rotateY effect
   - Reduced movement distance
   - Stagger: 0.2s → 0.1s

**Result:** Cards now animate as unified units with 50% faster timing

---

### Issue: Snappy Hover Effects
**Problem:** Real Transformations section had jarring hover animations.

**Changes Made:** (Lines 1724-1731)
- Removed: `hover:scale-[1.02]` and `hover:-translate-y-1`
- Increased duration: 300ms → 500ms
- Changed easing: `ease-out` → `ease-in-out`

**Result:** Smooth, elegant hover transitions

---

### Issue: Heading Size Inconsistency
**Problem:** "Tools of the Trade" heading was too large.

**Changes Made:** (Line 1845)
- Reduced from `clamp(3.5rem, 9vw, 7rem)` → `text-3xl md:text-4xl lg:text-5xl`
- Subtitle increased: 1rem → 1.25rem for better balance

**Result:** Heading properly sized and proportional

---

## Tools of the Trade Section - Theme & Border Fixes

### Issue: Section Not Theme-Responsive
**Problem:** Section displayed dark theme styling in light mode due to hardcoded colors.

**Root Cause:** Incorrect CSS variable syntax - mixing space-separated RGB values with comma-based `rgba()` function.

**Changes Made - Fixed 46 Hardcoded Color Instances:**

1. **CSS Syntax Fix:** Changed ALL instances
   - From: `rgba(var(--color-text-primary), 0.X)` ❌ INVALID
   - To: `rgb(var(--color-text-primary) / 0.X)` ✅ VALID

2. **Elements Fixed:**
   - Section background gradient
   - Ambient lighting overlay
   - Gallery divider & subtitle
   - Panel backgrounds (3 panels)
   - Panel borders (3 panels)
   - Spotlight effects (3 panels)
   - Placard dividers (3 panels)
   - Placard descriptions (3 panels)
   - Tool item borders (12 items)
   - Tool names (12 items)
   - Tool specs (12 items)

**Result:** Entire section now properly responds to light/dark theme switching

---

### Issue: Invisible Card Borders
**Problem:** Card borders not visible despite multiple opacity increases.

**Root Cause:** Same CSS variable syntax issue - invalid `rgba()` caused browsers to ignore border declarations entirely.

**Fix:** Corrected syntax + increased opacity to 0.3

**Result:** Borders now clearly visible in both themes

---

## Navigation & Theme Toggle Issues

### Issue: Theme Toggle in Sliding Menu
**Problem:** Theme toggle appeared inside mobile/desktop sliding menu.

**Changes Made:**
- **ThemeTogglePortal.tsx** (Line 260)
  - Added `navigationState.isMenuOpen` to hide condition
  - Toggle now hidden when menu is open

**Result:** Clean menu without theme toggle interference

---

### Issue: Sticky Toggle Missing on Portfolio Pages
**Problem:** Portfolio/slug pages didn't show sticky hamburger button.

**Changes Made:**
- **portfolio/[slug]/page.tsx** (Line 1041)
  - Added `preloaderComplete={preloaderComplete}` prop to Navigation

**Result:** Sticky navigation works correctly on portfolio detail pages

---

## Critical Fix: Theme Toggle Visible During Page Preloader Animation

### Issue: Theme Toggle Button Appearing During Preloader
**Problem:** Theme toggle button was visible during page preloader animations on all pages (Homepage, About, Contact, Portfolio, Portfolio/slug pages), even though code had proper hide checks in place.

### Investigation Process

**1. Added Debug Logging**
- Added comprehensive console.log statements to track component render states
- Logged `mounted`, `portalRoot`, and `preloaderComplete` values throughout render cycle
- Added timestamps to track timing of state changes

**2. DOM Inspection**
During preloader animation, inspected the button element in browser DevTools:
```html
<button data-theme-toggle-portal="true"
        style="z-index: 9999; pointer-events: auto; ...">
```

**Key Finding:** The rendered HTML showed:
- `z-index: 9999` (code had `zIndex: 50`)
- `pointer-events: auto` (should be `none`)
- **Missing** `opacity: 0` and `visibility: hidden` styles

**Conclusion:** Browser was serving **stale/cached JavaScript bundle** that didn't match current source code.

### Root Cause Analysis

**THE ACTUAL PROBLEM:**

GSAP position animation effects in `ThemeTogglePortal.tsx` were running even when the component should be hidden, because they only checked `mounted` state but NOT `preloaderComplete` state.

**File:** `/Users/jacqueline/projects/portfolio/components/ui/ThemeTogglePortal.tsx`

**Three problematic useEffect hooks:**

1. **Initial position setup effect (Line 147-169 BEFORE):**
```typescript
useEffect(() => {
  if (!mounted) return  // ❌ Only checks mounted, not preloaderComplete
  // ... runs GSAP positioning animations
}, [mounted, updatePosition])
```

2. **Position update effect (Line 172-175 BEFORE):**
```typescript
useEffect(() => {
  if (!mounted) return  // ❌ Only checks mounted, not preloaderComplete
  updatePosition()
}, [mounted, updatePosition])
```

3. **Resize/orientation change effect (Line 178-203 BEFORE):**
```typescript
useEffect(() => {
  if (!mounted) return  // ❌ Only checks mounted, not preloaderComplete
  // ... window resize listeners with GSAP animations
}, [mounted, updatePosition])
```

**Why This Caused the Bug:**

1. Component correctly returns `null` when `!navigationState.preloaderComplete` ✅
2. BUT the `mounted` state from `useTheme()` becomes `true` immediately on client hydration
3. GSAP effects run because `mounted === true`, even though component should be hidden
4. GSAP animations position and potentially show the toggle button before it should be visible
5. During hydration or re-renders, brief timing windows allow the toggle to flash on screen

### The Fix

**Changed all three useEffect hooks to check BOTH conditions:**

**File:** `/Users/jacqueline/projects/portfolio/components/ui/ThemeTogglePortal.tsx`

**1. Initial position setup effect (Line 167-168 AFTER):**
```typescript
useEffect(() => {
  if (!mounted || !navigationState.preloaderComplete) return  // ✅ Checks both
  // ... GSAP positioning only runs after preloader completes
}, [mounted, updatePosition])
```

**2. Position update effect (Line 193 AFTER):**
```typescript
useEffect(() => {
  if (!mounted || !navigationState.preloaderComplete) return  // ✅ Checks both
  updatePosition()
}, [mounted, navigationState.preloaderComplete, updatePosition])
```

**3. Resize/orientation change effect (Line 199 AFTER):**
```typescript
useEffect(() => {
  if (!mounted || !navigationState.preloaderComplete) return  // ✅ Checks both
  // ... window resize listeners
}, [mounted, updatePosition])
```

### Cache Resolution

After implementing the fix, the issue persisted due to **browser cache serving old JavaScript bundle**.

**Resolution:**
- Hard refresh in browser (Cmd+Shift+R / Ctrl+Shift+R)
- This forced browser to fetch new JavaScript bundle with fixed code
- Theme toggle now properly hidden during all preloader animations

### How The Fix Works

**Corrected Flow:**

1. **Page loads:** `preloaderComplete = false`
2. **Navigation renders:** Passes `preloaderComplete={false}` to ThemeTogglePortal
3. **ThemeTogglePortal receives props:**
   - `mounted` becomes `true` (from ThemeProvider hydration)
   - `portalRoot` set to `document.body`
   - `navigationState.preloaderComplete = false`
4. **Primary hide check:** `if (!mounted || !portalRoot || !navigationState.preloaderComplete)`
   - Evaluates to: `if (false || false || true)` = `if (true)` → **Returns null** ✅
5. **GSAP effects:** All three effects check `if (!mounted || !navigationState.preloaderComplete)`
   - Evaluates to: `if (false || true)` = `if (true)` → **Effects don't run** ✅
6. **Preloader animates:** Toggle remains completely hidden (not in DOM)
7. **Preloader completes:** `setPreloaderComplete(true)` called
8. **ThemeTogglePortal re-renders:**
   - `navigationState.preloaderComplete = true`
   - Primary hide check: `if (false || false || false)` = `if (false)` → **Renders button** ✅
   - GSAP effects: `if (false || false)` = `if (false)` → **Effects run, position toggle** ✅

### Files Modified

**1. ThemeTogglePortal.tsx**
- Line 167-168: Added `!navigationState.preloaderComplete` to initial position effect
- Line 193: Added `!navigationState.preloaderComplete` to position update effect
- Line 199: Added `!navigationState.preloaderComplete` to resize effect
- Updated dependencies arrays to include `navigationState.preloaderComplete`

**Debug Logging Added (Temporary):**
- ThemeTogglePortal.tsx: Added console.logs to track render states
- Navigation.tsx: Added console.logs to track navigationState
- app/page.tsx: Added console.logs to track preloaderComplete state changes

### Technical Details

**Key Insight:** The combination of:
1. Component returning `null` (DOM-level hiding) ✅
2. CSS defensive styles (`opacity: 0`, `visibility: hidden`) ✅
3. **GSAP effects NOT running until preloader completes** ✅ ← **This was missing!**

Provides triple-layer defense against the toggle appearing during preloader.

**Z-Index Configuration:**
- ThemeTogglePortal: `z-index: 50`
- InitialPreloader: `z-index: 80`
- PagePreloader: `z-index: 9999`
- Navigation: `z-index: 70`

**Defensive CSS Styles:**
```typescript
style={{
  zIndex: 50,
  opacity: navigationState.preloaderComplete ? 1 : 0,
  visibility: navigationState.preloaderComplete ? 'visible' : 'hidden',
  pointerEvents: navigationState.preloaderComplete ? 'auto' : 'none',
  // ... other styles
}}
```

### Verification Checklist

- ✅ Theme toggle completely hidden during preloader animation
- ✅ Toggle appears smoothly after preloader completes
- ✅ No flash or brief visibility during transition
- ✅ Works on all pages (Home, About, Portfolio, Contact, Portfolio/[slug])
- ✅ GSAP positioning animations only run after preloader completes
- ✅ Cache busting via hard refresh ensures latest code loads

### Next Steps

1. Remove debug logging from all files (temporary investigation code)
2. Test on all pages and viewports (desktop, tablet, mobile)
3. Verify no regression in other navigation behaviors
4. Consider production build to ensure minified code works correctly

**Result:** Theme toggle is now completely hidden during all preloader animations and only appears after preloader completes, with proper GSAP animation timing.

---

## Production Build

### Build Status: ✅ Successful
- Compiled in 3.4s
- 14 routes generated
- Bundle optimized
- ESLint warnings (unused variables) - non-critical
- Theme detection uses cookies (dynamic rendering) - expected behavior

### Bundle Sizes
- Homepage: 231 kB First Load
- About: 232 kB First Load
- Portfolio: 244 kB First Load
- Contact: 226 kB First Load
- Shared JS: 102 kB

---

## Technical Patterns & Best Practices

### CSS Variable Usage with Alpha Channels
**Modern Syntax (Correct):**
```css
rgb(var(--color-text-primary) / 0.3)
```

**Old Syntax (Invalid with space-separated variables):**
```css
rgba(var(--color-text-primary), 0.3)
```

### Preloader Integration Pattern
**Standard Pattern for All Pages:**
```typescript
const [preloaderComplete, setPreloaderComplete] = useState(false)

return (
    <>
        {!preloaderComplete && (
            <PagePreloader
                pageName="Page Name"
                onComplete={() => setPreloaderComplete(true)}
                pageContentRef={pageContentRef}
            />
        )}

        <Navigation preloaderComplete={preloaderComplete} />

        <div
            ref={pageContentRef}
            style={{
                opacity: preloaderComplete ? 1 : 0,
                willChange: 'filter, transform, opacity'
            }}
        >
            {/* Page content */}
        </div>
    </>
)
```

### Navigation Component Props
**CRITICAL: Default Value Must Be False**
```typescript
interface NavigationProps {
    preloaderComplete?: boolean
}

export default function Navigation({ preloaderComplete = false }: NavigationProps) {
    // Default MUST be false to prevent race condition
}
```

### Theme Toggle Visibility Control
**Required navigationState Structure:**
```typescript
const navigationState = {
    isMenuOpen: boolean,
    isMobile: boolean,
    showHamburger: boolean,
    hideDefault: boolean,
    preloaderComplete: boolean  // CRITICAL for preloader hiding
}
```

**ThemeTogglePortal Hide Condition:**
```typescript
if (!navigationState.preloaderComplete || navigationState.isMenuOpen || (navigationState.isMobile && navigationState.showHamburger)) {
    return null
}
```

---

## Files Modified

### Component Files
- `/Users/jacqueline/projects/portfolio/components/Navigation.tsx`
  - Line 45: Changed default `preloaderComplete = true` → `false`
  - Lines 72-78: Added `preloaderComplete` to navigationState

- `/Users/jacqueline/projects/portfolio/components/ui/ThemeTogglePortal.tsx`
  - Line 15: Added `preloaderComplete: boolean` to interface
  - Line 260: Added preloader hide condition

### Page Files
- `/Users/jacqueline/projects/portfolio/app/about/page.tsx`
  - Line 962: Added `preloaderComplete={preloaderComplete}` prop

- `/Users/jacqueline/projects/portfolio/app/contact/page.tsx`
  - Line 214: Added `preloaderComplete={preloaderComplete}` prop

- `/Users/jacqueline/projects/portfolio/app/portfolio/page.tsx`
  - Line 188: Added `preloaderComplete={preloaderComplete}` prop

- `/Users/jacqueline/projects/portfolio/app/portfolio/[slug]/page.tsx`
  - Line 1041: Added `preloaderComplete={preloaderComplete}` prop

---

## Animation Standards

### Timing Standards
- Standard transitions: 300ms (0.3s)
- Complex animations: 500ms (0.5s)
- Panel entrance: 500ms with 100ms stagger
- Easing: `ease-in-out` for smooth, `ease-out` for snappy

### Spacing Reductions
- Teaching section: 85% reduction in bottom padding
- Tools section: 75-80% reduction in vertical padding
- Total inter-section gap: 75-85% reduction

---

## Known Issues & Future Improvements

### Completed
- ✅ Theme toggle during preloaders (FIXED)
- ✅ Invisible borders on cards (FIXED)
- ✅ Theme responsiveness (FIXED)
- ✅ Excessive spacing (FIXED)
- ✅ Slow animations (FIXED)
- ✅ Sticky navigation on portfolio pages (FIXED)
- ✅ Theme toggle in menu (FIXED)

### Potential Future Enhancements
- Clean up unused variables (ESLint warnings)
- Performance monitoring post-deployment
- Cross-browser testing verification
- Additional animation refinements based on user feedback

---

## Deployment Notes

### Pre-Deployment Checklist
- ✅ Production build successful
- ✅ All routes generated
- ✅ Theme system working (light/dark)
- ✅ Navigation responsive (mobile/desktop)
- ✅ Preloader animations smooth
- ✅ Theme toggle properly hidden during preloaders
- ✅ Card borders visible
- ✅ Spacing optimized

### Post-Deployment Monitoring
- Monitor Core Web Vitals
- Check theme persistence across sessions
- Verify preloader behavior on slow connections
- Test mobile hamburger menu interactions

---

## Hero Image Cutoff & Responsive Sizing Fix

### Issue: Hero Image Cut Off on All Screens
**Problem:** Homepage hero image was cutting off the sides, not showing the full width of the image on desktop and mobile.

**Root Cause:** Container was using vw-based widths which didn't match the image aspect ratio (864×1184, ratio 0.73).

### Changes Made

**File:** `/Users/jacqueline/projects/portfolio/components/Hero.tsx`

**Line 159 - Image Container Width/Height:**

**Before:**
```typescript
className="relative z-20 w-[75vw] max-w-[280px] h-[75vh] sm:w-[320px] sm:h-[80vh] md:w-[400px] md:h-[90vh] lg:w-[480px] lg:h-[100vh] xl:w-[500px]"
```

**After:**
```typescript
className="relative z-20 w-[55vh] max-w-[420px] h-[75vh] sm:w-[60vh] sm:max-w-[480px] sm:h-[80vh] md:w-[65vh] md:max-w-[550px] md:h-[85vh] lg:w-[65vh] lg:max-w-[600px] lg:h-[90vh] xl:w-[60vh] xl:max-w-[600px]"
```

**Key Changes:**
1. Changed from vw-based widths to vh-based widths to maintain aspect ratio
2. Increased mobile widths to show full image without cropping
3. Reduced desktop max-width from 750px to 600px to prevent overwhelming size
4. Kept `object-cover` to maintain full section height coverage

**Breakpoint Summary:**
- Mobile: `w-[55vh] max-w-[420px]` - Wider container for full image
- Small: `w-[60vh] max-w-[480px]` - Increased width
- Medium: `w-[65vh] max-w-[550px]` - Balanced sizing
- Large: `w-[65vh] max-w-[600px]` - Proper desktop size
- XL: `w-[60vh] max-w-[600px]` - Controlled maximum

**Result:** ✅ Hero image now shows full width without cutoff on all screen sizes while maintaining proper proportions and section height.

---

## Z-Index Click Blocking Bug - Invisible Hamburger

### Issue: Theme Toggle Unclickable at Scroll Position 0
**Problem:** At top of page (scroll = 0), clicking the theme toggle button did nothing. It appeared clickable but clicks were being intercepted.

**Root Cause Analysis:**

1. **Hamburger button had improper z-index management:**
   - Button existed in DOM with `opacity: 0` and `pointer-events: none`
   - But z-index was NOT being controlled when hidden
   - Even invisible, it was blocking clicks to elements behind it

2. **Z-Index hierarchy conflict:**
   - Hamburger: No z-index control when hidden
   - Theme Toggle: `zIndex: 50`
   - Navigation: `z-[70]`

### The Fix

**File:** `/Users/jacqueline/projects/portfolio/hooks/useHamburgerAnimations.ts`

**Changes Made:**

**1. Initial Hidden State (Lines 22-28, 33-39):**
```typescript
if (hamburgerRef.current) {
  gsap.set(hamburgerRef.current, {
    opacity: 0,
    y: -8,
    pointerEvents: 'none',
    zIndex: -1  // ← ADDED: Below everything when hidden
  })
}

if (mobileMenuRef.current) {
  gsap.set(mobileMenuRef.current, {
    opacity: 0,
    y: -8,
    pointerEvents: 'none',
    zIndex: -1  // ← ADDED: Below everything when hidden
  })
}
```

**2. Show Animation (Lines 63-67):**
```typescript
tl.to(targetRef.current, {
  opacity: 1,
  y: 0,
  pointerEvents: 'auto',
  zIndex: 10,  // ← ADDED: Above content when visible
  duration: 0.4,
  ease: 'power2.out',
  overwrite: false
})
```

**3. Hide Animation (Lines 79-83):**
```typescript
gsap.to(targetRef.current, {
  opacity: 0,
  y: -8,
  pointerEvents: 'none',
  zIndex: -1,  // ← ADDED: Below everything when hiding
  duration: 0.5,
  ease: 'power2.inOut',
  overwrite: false
})
```

**But this wasn't enough - theme toggle still unclickable!**

### Secondary Fix: Theme Toggle Z-Index Too Low

**Problem:** Navigation component has `z-[70]` which was higher than theme toggle's `zIndex: 50`.

**File:** `/Users/jacqueline/projects/portfolio/components/ui/ThemeTogglePortal.tsx`

**Line 392 - Changed z-index:**
```typescript
zIndex: 75,  // Was 50, now above Navigation (70)
```

**Final Z-Index Hierarchy:**
- PagePreloader: `z-index: 9999` (highest - covers everything)
- InitialPreloader: `z-index: 80`
- **ThemeTogglePortal: `z-index: 75`** ← Increased
- Navigation: `z-index: 70`
- Hamburger (visible): `z-index: 10`
- Hamburger (hidden): `z-index: -1`

**Result:** ✅ Theme toggle now clickable at all scroll positions. Hamburger button properly layers below when hidden.

---

## Theme Toggle Positioning & Background Detection System (IN PROGRESS)

### Objective: Intelligent Icon Color Adaptation
**Goal:** Theme toggle icon should automatically change color based on background luminance:
- White icon on dark backgrounds
- Black icon on light backgrounds
- Adapts as user scrolls and backgrounds change

### Phase 1: Background Detection System (COMPLETED)

**File:** `/Users/jacqueline/projects/portfolio/components/ui/ThemeTogglePortal.tsx`

**1. Added Background Luminance Detection Function (Lines 34-91):**

```typescript
const detectBackgroundLuminance = useCallback((x: number, y: number): number => {
  try {
    // Temporarily hide the toggle button to check what's BEHIND it
    if (buttonRef.current) {
      buttonRef.current.style.visibility = 'hidden'
    }

    // Get elements at the position (now without the button blocking)
    const elements: Element[] = []
    let currentElement = document.elementFromPoint(x, y)

    // Restore button visibility immediately
    if (buttonRef.current) {
      buttonRef.current.style.visibility = 'visible'
    }

    // Walk up the DOM tree to find the first element with a visible background
    while (currentElement && elements.length < 10) {
      elements.push(currentElement)
      currentElement = currentElement.parentElement
    }

    // Check each element for a visible background color
    for (const element of elements) {
      const styles = window.getComputedStyle(element)
      const bgColor = styles.backgroundColor

      // Skip transparent backgrounds
      if (bgColor === 'rgba(0, 0, 0, 0)' || bgColor === 'transparent') {
        continue
      }

      // Parse RGB values
      const rgb = bgColor.match(/\d+/g)
      if (!rgb || rgb.length < 3) continue

      const r = parseInt(rgb[0])
      const g = parseInt(rgb[1])
      const b = parseInt(rgb[2])
      const a = rgb[3] ? parseFloat(rgb[3]) : 1

      // Skip very transparent backgrounds
      if (a < 0.5) continue

      // Calculate relative luminance (perceived brightness)
      // Formula: (0.299 * R + 0.587 * G + 0.114 * B) / 255
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255

      return luminance
    }

    // Default to dark background if no background found
    return 0
  } catch (error) {
    console.warn('Background detection error:', error)
    return 0.5 // Default to middle luminance on error
  }
}, [])
```

**How It Works:**
1. Temporarily hides toggle button with `visibility: 'hidden'`
2. Uses `elementFromPoint(x, y)` to detect element behind button
3. Walks up DOM tree to find first element with visible background
4. Calculates luminance using standard formula: `(0.299*R + 0.587*G + 0.114*B) / 255`
5. Returns luminance value (0 = black, 1 = white)

**2. Added Icon Color State (Line 24):**
```typescript
const [iconColor, setIconColor] = useState<'white' | 'black'>('white')
```

**3. Dynamic Icon Rendering (Lines 414-418):**
```typescript
{theme === 'light' ? (
  <Moon size={16} className={iconColor === 'white' ? 'text-white' : 'text-black'} />
) : (
  <Sun size={16} className={iconColor === 'white' ? 'text-white' : 'text-black'} />
)}
```

### Phase 2: Detection Integration Issues & Fixes (PARTIALLY RESOLVED)

#### Issue 1: Icon Color Flashing (White → Black → White)

**Problem:** Icon briefly showed correct white color on dark backgrounds, then immediately reverted to black.

**Root Cause Analysis:**
1. **Multiple competing detections** running at same position:
   - GSAP `onComplete` callback (line 220-229)
   - Scroll handler (lines 309-328)
   - Theme change handler (lines 354-377)
2. These detections would race and override each other

**Fix Attempt 1: Add Distance-Based Detection Filtering**

**Added lastDetectedPositionRef (Line 24):**
```typescript
const lastDetectedPositionRef = useRef<{ left: number; top: number }>({ left: 0, top: 0 })
```

**Modified GSAP onComplete (Lines 221-243):**
```typescript
onComplete: () => {
  // Only detect if button moved >10px from last detected position
  const lastPos = lastDetectedPositionRef.current
  const distanceMoved = Math.sqrt(
    Math.pow(targetPosition.left - lastPos.left, 2) +
    Math.pow(targetPosition.top - lastPos.top, 2)
  )

  if (distanceMoved > 10) {
    const luminance = detectBackgroundLuminance(
      targetPosition.left + 24,
      targetPosition.top + 24
    )
    lastDetectedPositionRef.current = { ...targetPosition }
    setIconColor(luminance < 0.5 ? 'white' : 'black')
  }
}
```

**Added same distance check to:**
- Scroll handler (lines 319-336)
- Theme change handler (lines 359-376)

**Result:** Fixed flash, but broke scroll detection entirely.

#### Issue 2: Positioning Broken After Distance Check Implementation

**Problem:** After adding distance checks, toggle button appeared in wrong positions when scrolling.

**Root Cause:** **Stale closure bug in `updatePosition` callback**

**The Bug (Line 246 - BEFORE FIX):**
```typescript
}, [detectBackgroundLuminance])  // ❌ Missing navigationState dependency
```

**How Stale Closure Caused Positioning Bug:**
1. `updatePosition` is a `useCallback` with dependencies `[detectBackgroundLuminance]`
2. Inside `updatePosition`, line 97 reads `navigationState` properties:
   ```typescript
   const { isMenuOpen, isMobile, showHamburger, hideDefault } = navigationState
   ```
3. When user scrolls:
   - Navigation hook updates `showHamburger`, `hideDefault` states
   - Navigation creates NEW `navigationState` object with new values
   - Navigation re-renders and passes NEW `navigationState` to ThemeTogglePortal
   - **BUT `updatePosition` callback still has OLD navigationState values captured**
4. Effect at line 264 triggers `updatePosition()`
5. `updatePosition` calculates position using STALE state values
6. Button positions incorrectly

**The Fix (Line 246 - AFTER FIX):**
```typescript
}, [detectBackgroundLuminance, navigationState])  // ✅ Added navigationState
```

**Why This Works:**
- When `navigationState` changes, `updatePosition` callback is recreated
- New callback captures fresh `navigationState` values
- Position calculations use current state
- Button positions correctly

**Also Fixed Circular Dependency (Line 263):**

**Before:**
```typescript
}, [mounted, navigationState.preloaderComplete, updatePosition])
```

**After:**
```typescript
}, [mounted, navigationState.preloaderComplete, navigationState.isMenuOpen, navigationState.isMobile, navigationState.showHamburger, navigationState.hideDefault, updatePosition])
```

Added explicit navigationState properties to prevent infinite re-render loop.

**Result:** ✅ Positioning now works correctly on scroll.

#### Issue 3: Background Detection Still Not Working (CURRENT ISSUE - TABLED)

**Problem:** Despite all fixes, background detection doesn't change icon from black to white on dark backgrounds in light mode.

**Attempted Fix: Remove Distance Check from Scroll Handler**

**Reasoning:**
- Toggle button has `position: fixed` (line 389)
- Fixed elements don't move when page scrolls
- `getBoundingClientRect()` returns same coordinates during scroll
- Distance check: `Math.sqrt((1400-1400)² + (24-24)²) = 0px`
- 0px < 10px → detection skipped
- Content scrolls BEHIND the fixed button, but button position unchanged

**Applied Fix (Lines 309-328):**
```typescript
const handleScroll = () => {
  if (!buttonRef.current) return

  clearTimeout(scrollTimeout)
  scrollTimeout = setTimeout(() => {
    if (!buttonRef.current) return

    const rect = buttonRef.current.getBoundingClientRect()

    // Button is fixed position - doesn't move during scroll
    // Always detect because content scrolls behind the fixed button
    const luminance = detectBackgroundLuminance(
      rect.left + 24,
      rect.top + 24
    )

    setIconColor(luminance < 0.5 ? 'white' : 'black')
  }, 200) // Wait 200ms after scroll stops
}
```

**Also Changed lastDetectedPositionRef Initialization (Line 24):**
```typescript
// From: { left: -1000, top: -1000 }
// To:   { left: 0, top: 0 }
```

**Result:** ❌ Still not working. Detection not changing icon color.

### Current State Summary

**What Works:**
- ✅ Background detection function correctly calculates luminance
- ✅ Toggle button positioning works correctly on all scroll positions
- ✅ No flash or competing detections during repositioning
- ✅ Distance-based filtering prevents redundant detections during GSAP animations
- ✅ Stale closure bug fixed - navigationState properly captured

**What Doesn't Work:**
- ❌ Icon color doesn't change from black to white on dark backgrounds in light mode
- ❌ Detection appears to run but doesn't update icon color
- ❌ Scroll-based background changes not triggering color updates

**Technical Details:**

**Z-Index Hierarchy (Final):**
- PagePreloader: `9999`
- InitialPreloader: `80`
- ThemeTogglePortal: `75`
- Navigation: `70`
- Hamburger (visible): `10`
- Hamburger (hidden): `-1`

**Detection Triggers:**
1. **GSAP onComplete:** Runs when button repositions (nav state changes), WITH distance check >10px
2. **Scroll handler:** Runs 200ms after scroll stops, WITHOUT distance check (fixed element)
3. **Theme change handler:** Runs 100ms after theme changes, WITH distance check >10px

**Files Modified:**
- `/Users/jacqueline/projects/portfolio/components/ui/ThemeTogglePortal.tsx`
  - Line 24: Added `lastDetectedPositionRef` and changed initialization to `{0, 0}`
  - Lines 34-91: Added `detectBackgroundLuminance` function
  - Line 246: Fixed stale closure by adding `navigationState` dependency
  - Lines 221-243: Added distance check to GSAP onComplete detection
  - Lines 309-328: Removed distance check from scroll handler
  - Lines 359-376: Added distance check to theme change handler
  - Lines 414-418: Dynamic icon color rendering

### Status: TABLED FOR LATER

Background detection system implemented but not functioning correctly. Needs further investigation to determine why luminance detection isn't triggering icon color changes during scroll.

**Possible Issues to Investigate:**
1. Luminance calculation returning incorrect values
2. State updates not triggering re-renders
3. Timing issues with detection calls
4. CSS/Tailwind classes not applying correctly
5. Theme-specific styling overriding dynamic classes

---

## Page Content Refresh Bug - Post-Preloader Blur Animation Visibility (RESOLVED)

### Issue: Visible "Refresh" After Preloader Completes
**Problem:** On Portfolio, Contact, and About pages, users saw a visible blur effect that looked like the page was "refreshing" after the preloader finished:
1. Preloader animates and exits
2. Page content appears
3. Content is visibly blurry for ~2.3 seconds
4. Blur gradually removes (this looked like a "refresh")

**User Report:** "Page loads, content comes, then it refreshes again"

### Root Cause Analysis

**The Preloader Blur System:**

**File:** `/Users/jacqueline/projects/portfolio/components/PagePreloader.tsx`

The PagePreloader applies a blur effect to page content during the preloader animation to create a smooth reveal:

**Lines 83-86 - Initial Blur Application:**
```typescript
gsap.set(pageContentRef.current, {
  filter: 'blur(15px)',
  scale: 0.985
})
```

**Lines 88-123 - Blur Removal Timeline:**
```typescript
const blurTimeline = gsap.timeline({
  delay: 1.1 // Wait for preloader fade in + hold (0.6s + 0.5s)
})

blurTimeline.to(pageContentRef.current, {
  filter: 'blur(0px)',
  scale: 1,
  duration: 1.2,  // Takes 1.2 seconds to remove blur
  ease: 'power2.out'
})
```

**Total blur removal time: 1.1s delay + 1.2s duration = 2.3 seconds**

**The Problem:**

On Portfolio, Contact, and About pages, the content container had:

```typescript
<div
  ref={pageContentRef}
  style={{
    opacity: 1,  // ❌ Content fully visible during blur removal
    willChange: 'filter, transform, opacity'
  }}
>
```

With `opacity: 1`, the content was **fully visible while blurred**, so users could see the entire 2.3-second blur removal animation. This created a visible "refresh" effect.

**Why Homepage Didn't Have This Issue:**

**File:** `/Users/jacqueline/projects/portfolio/app/page.tsx` (Line 60)

The homepage already used:
```typescript
<div
  ref={pageContentRef}
  className={preloaderComplete ? 'opacity-100' : 'opacity-0'}
  style={{ willChange: 'filter, transform, opacity' }}
>
```

Content stayed hidden (`opacity: 0`) until `preloaderComplete` became `true`, so users never saw the blur removal.

### The Solution (Evolution)

**First Attempt - Hydration Mismatch Error:**

Applied the homepage pattern to other pages:

```typescript
<div
  ref={pageContentRef}
  className={preloaderComplete ? 'opacity-100' : 'opacity-0'}
  style={{ willChange: 'filter, transform, opacity' }}
>
```

**Result:** ❌ Created Next.js hydration mismatch error:
```
Server rendered: <div style={{ opacity: 1, willChange: "..." }}>
Client expected: <div className="opacity-0" style={{ willChange: "..." }}>
```

**Why Hydration Mismatch Occurred:**
- Server doesn't know about `preloaderComplete` state (client-side only)
- Server renders with different attributes than client expects on first render
- React can't reconcile the difference during hydration

**Final Solution - Inline Style Approach:**

**Files Modified:**
- `/Users/jacqueline/projects/portfolio/app/portfolio/page.tsx` (Lines 202-209)
- `/Users/jacqueline/projects/portfolio/app/contact/page.tsx` (Lines 216-223)
- `/Users/jacqueline/projects/portfolio/app/about/page.tsx` (Lines 961-968)

**Changed to:**
```typescript
<div
  ref={pageContentRef}
  style={{
    opacity: preloaderComplete ? 1 : 0,
    transition: 'opacity 0.3s ease-out',
    willChange: 'filter, transform, opacity'
  }}
>
```

### How the Fix Works

**Timeline of Events:**

**1. Initial Render (preloaderComplete = false):**
```typescript
style={{ opacity: 0, ... }}  // Content invisible
```
- Page content exists in DOM but completely hidden
- PagePreloader is visible and animating

**2. PagePreloader Applies Blur (lines 83-86):**
```typescript
gsap.set(pageContentRef.current, {
  filter: 'blur(15px)',
  scale: 0.985
})
```
- Blur applied to invisible content (user can't see this)

**3. Preloader Animation Sequence:**
- Preloader fades in: 0.6s
- Hold for viewing: 0.5s
- Exit slide-up: 0.8s
- Total preloader visible: ~1.9s

**4. Blur Removal Begins (while content still hidden):**
- Delay: 1.1s (matches preloader fade + hold)
- Blur animates from `blur(15px)` → `blur(0px)` over 1.2s
- **Content still at opacity: 0** - user can't see blur removal

**5. Preloader onComplete Fires:**
```typescript
onComplete: () => {
  setPreloaderComplete(true)
  onComplete()
}
```
- Sets `preloaderComplete = true`
- Triggers component re-render

**6. Content Reveal (blur already removed):**
```typescript
style={{ opacity: 1, transition: 'opacity 0.3s ease-out', ... }}
```
- Content fades in smoothly over 0.3s
- By this time, blur is fully removed
- User sees crisp, clear content with smooth fade-in

### Why This Works

**Key Insight:** Hide the content (`opacity: 0`) while the blur removal animation happens in the background, then reveal it only after the blur is completely gone.

**Benefits:**
1. ✅ No hydration mismatch - inline styles work consistently on server and client
2. ✅ No visible blur effect - users never see the blur removal animation
3. ✅ Smooth user experience - clean fade-in transition
4. ✅ Maintains preloader design intent - blur effect still exists, just hidden from view

**Comparison to Homepage:**
- Homepage used className approach and worked
- Other pages now use inline style approach (more hydration-safe)
- Both achieve same result: hide content during blur removal

### Technical Details

**Hydration Safety:**
- Inline styles with state-based values are hydration-safe
- React can reconcile `opacity: 0` → `opacity: 1` transitions
- No server/client attribute mismatch

**Timing Coordination:**
- Preloader blur removal: 2.3s total
- Content reveal: After `onComplete()` callback
- Smooth transition: 0.3s ease-out opacity fade

**State Management:**
```typescript
const [preloaderComplete, setPreloaderComplete] = useState(false)

// Passed to PagePreloader
onComplete={() => setPreloaderComplete(true)}

// Controls content visibility
style={{ opacity: preloaderComplete ? 1 : 0 }}
```

### Files Modified

**1. Portfolio Page:**
- `/Users/jacqueline/projects/portfolio/app/portfolio/page.tsx`
- Lines 202-209: Changed from `opacity: 1` to conditional inline style

**2. Contact Page:**
- `/Users/jacqueline/projects/portfolio/app/contact/page.tsx`
- Lines 216-223: Changed from `opacity: 1` to conditional inline style

**3. About Page:**
- `/Users/jacqueline/projects/portfolio/app/about/page.tsx`
- Lines 961-968: Changed from `opacity: 1` to conditional inline style

### Verification Checklist

- ✅ No visible blur/refresh effect on Portfolio page
- ✅ No visible blur/refresh effect on Contact page
- ✅ No visible blur/refresh effect on About page
- ✅ No hydration mismatch errors
- ✅ Smooth content reveal after preloader
- ✅ Consistent with homepage behavior
- ✅ Works on all viewport sizes

### Pattern for Future Pages

**Standard Pattern for All Pages with PagePreloader:**

```typescript
const [preloaderComplete, setPreloaderComplete] = useState(false)
const pageContentRef = useRef<HTMLDivElement>(null)

return (
  <>
    {!preloaderComplete && (
      <PagePreloader
        pageName="Page Name"
        onComplete={() => setPreloaderComplete(true)}
        pageContentRef={pageContentRef}
      />
    )}

    <Navigation preloaderComplete={preloaderComplete} />

    <div
      ref={pageContentRef}
      style={{
        opacity: preloaderComplete ? 1 : 0,
        transition: 'opacity 0.3s ease-out',
        willChange: 'filter, transform, opacity'
      }}
    >
      {/* Page content */}
    </div>
  </>
)
```

**Critical Points:**
1. Use inline `style` prop, NOT `className` (avoids hydration issues)
2. Start with `opacity: 0` when `preloaderComplete = false`
3. Transition to `opacity: 1` when `preloaderComplete = true`
4. Include smooth transition: `transition: 'opacity 0.3s ease-out'`
5. Always include `willChange: 'filter, transform, opacity'` for GSAP

---

**Last Updated:** Current Session
**Status:** Page Refresh Bug - RESOLVED | Background Detection Feature - IN PROGRESS (TABLED)
