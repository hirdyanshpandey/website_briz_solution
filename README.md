# Briz Solution

[ChatGPT live preview](https://briz-solution.hirdyansh-pandey.chatgpt.site/) · [Capabilities](https://briz-solution.hirdyansh-pandey.chatgpt.site/capabilities) · [Technology map](https://briz-solution.hirdyansh-pandey.chatgpt.site/technology) · [About](https://briz-solution.hirdyansh-pandey.chatgpt.site/about)

The showroom covers aviation and A320 training, VR and AR, enterprise software, automation, AI, cloud and managed services. Visitors can filter services, explore project results, ask questions by voice or text and prepare a WhatsApp enquiry.

## Run on your computer

Install [Node.js 24 LTS](https://nodejs.org/) with npm and [Git](https://git-scm.com/downloads). [View the GitHub repository](https://github.com/hirdyanshpandey/briz_solution). For the source ZIP or Git bundle, use the instructions below. In Terminal or PowerShell run these commands one line at a time.

```sh
git clone https://github.com/hirdyanshpandey/briz_solution.git
cd briz_solution
node --version
npm --version
npm ci
npm start
```

If using a ZIP, extract it and open a terminal in the folder containing package.json. Start at the node version check. Use Node v24.x. No separate database server, cloud login, API key or environment file is needed for local use.

Wait for **Briz running**, then open [the website](http://localhost:3000/), [capabilities](http://localhost:3000/capabilities) or [team login](http://localhost:3000/admin). Keep the terminal running. Press Ctrl+C to stop. Next time use `npm start` in this folder. Restart after editing server files.

| Goal | Command | Open |
| --- | --- | --- |
| Full application with editing, local users and stored enquiries | `npm start` | http://localhost:3000/ |
| Rebuild and view the public ChatGPT version locally | `npm run preview` | http://127.0.0.1:3210/ |

The public preview uses a fresh seeded database for each build. It omits admin pages and opens an email draft for enquiries. Local CMS edits stay in your local database. Neither command updates the live site. To compare the same language on both sites append `?lang=en` to each URL. Region detection and browser voice features can vary by device.

## Alternative setup

If port 3000 is already in use or shows an older website, create a file named `.env` next to package.json with these two lines.

```dotenv
PORT=3075
SITE_URL=http://localhost:3075
```

Run `node --env-file=.env server.mjs` and open [the alternate website](http://localhost:3075/) or [admin login](http://localhost:3075/admin). Use this command each time you want the alternate port.

To update an existing GitHub clone, save your changes and run the following from its root.

```sh
git pull --ff-only
npm ci
npm start
```

## First admin login

Start the full application. Open a second terminal in the project folder. The username is **admin**. Read the generated password privately with the command for your system.

**Windows PowerShell**

```powershell
Get-Content .\data\initial-password
```

**macOS or Linux**

```sh
cat data/initial-password
```

Use [Admin](http://localhost:3000/admin) and sign in as Super Admin. Keep the password in a password manager. The file is created on first local startup when ADMIN_PASSWORD is unset. Setting that variable later does not reset an existing account. The password file, database, uploads and private submissions belong outside Git. Back up the entire data directory with the server stopped before moving machines.

## Editorial guide

From Users, create individual Employee, Manager and CEO accounts. Employees choose Blogs, New blog, then save or submit. Use Markdown formatting and Preview. Reviewers open Review queue, write feedback and request changes or approve. Publish or schedule separately in UTC. Publishing from the editor is also a direct management approval. Staff can add case studies and confirm permissions. The A320 example starts privately. Review names, rights, metrics and content before publication. Revision history includes old content and feedback. Enquiries holds consultation requests and job applications as well as sales enquiries.

## Hosting

Use one persistent Node process with writable storage outside public. Configure SITE_URL to the exact HTTPS origin, NODE_ENV=production, ADMIN_PASSWORD and DATA. Use a reverse proxy preserving Host and limiting upload sizes. SQLite tables initialize on startup. Back up via SQLite online backup, encrypt backups and test restores. The scheduler checks every ten seconds and catches up at startup. SMTP_URL, FROM and MANAGEMENT_EMAIL enable enquiry email. Do not commit secrets.

## Migration and launch checks

The original Next.js application remains separate. This build uses selected repository VR photography and new unbranded artwork. Verify branding, copy, client approvals, image rights and privacy terms. Migrate legacy content and full redirect map before DNS changes. This implementation has basic local accounts and aggregate page counts. Add MFA, password recovery, operational monitoring, retention rules, accessibility and performance audits before production. The generic 3D illustration is not an engineering reference.

## Virtual showroom

The public catalogue was assembled from GitHub master 67300e4. Run npm run build to export. The export targets sites/briz/source, emits the public pages only, and substitutes a mailto draft for the private lead form. Set the public origin in export.mjs for a different domain. Products are sourced from products.mjs and the curated team, training, navigation and study data from catalog.json. The AI-rendered galleries illustrate the business and are not photographs of company facilities. WebXR needs HTTPS and a compatible immersive-vr browser. Physical headset validation is pending.

## Ask Briz

The guide runs weighted nearest-neighbour retrieval on the public catalogue. It can use an already-available browser LanguageModel to classify ambiguous questions. Answers are sourced from the catalogue. No API keys are needed. Microphone dictation depends on browser support and may send voice data to the browser vendor. Read-aloud uses speechSynthesis. Questions stay in page memory unless the visitor saves a brief or opens a WhatsApp message. The WhatsApp phone number matches the original site. The visitor reviews the draft and must send it in WhatsApp. Run guide_test.py on port 3197 to check the map and assistant using Playwright. Speech events and opening WhatsApp are simulated.

## Languages and hosting

The language menu offers English, Hindi, French, Spanish, Arabic, Portuguese and German. Auto uses the country supplied by the hosting edge, with browser preference for mixed regions or missing signals. Explicit ?lang=fr overrides a stored choice for a visit. Auto clears the saved choice. Country is approximate. The worker does not save IPs. English remains the fallback for new or missing copy. Public translations in public/locales originate from offline Argos translation models with selected manual edits. Arrange native-speaker review, especially for aerospace and legal copy.

Run npm run build, then node bundle.mjs to generate edge/dist/server/index.js. Deploy this as a Worker with request.cf.country support. For local QA run node edge-test.mjs and python locale_test.py. Only the local test harness accepts the x-test-region header. A plain local Express launch uses browser language as it lacks the hosting network country metadata.

## Internal pages

The About page uses the existing company profile figures and the services array. Bars measure catalogue entries per category, not sales or market share. Mission and vision are editorial summaries of the company statements. The campus illustration is conceptual. The five stages explain a typical engagement and do not indicate completion of a particular project. The leadership section uses the source website's photos and initials for the missing portrait.

Use internal_test.py with the local edge-test.mjs server to verify in-page jumps, category drill-downs, process selection and layout. The public export now writes into sites/briz/source before the Worker bundling step.

## Cloudflare Workers

Use Node 24 and npm ci. Run npm run build to generate the public site from a clean temporary database. Run npx wrangler dev to preview, or npx wrangler login followed by npm run deploy to publish on workers.dev. For Cloudflare Git builds use npm run build and npx wrangler deploy. The Worker uses the country code supplied by Cloudflare for language selection.

This export excludes team login, SQLite content changes and lead storage. Contact requests open an email draft. Use the Node application with persistent storage for the full editorial workflow. The capability directory is maintained in capabilities.mjs with solution names and routes in server.mjs.

Run npm test for backend checks. After npm run build and node bundle.mjs, start node edge-test.mjs and run python navigation_test.py with Playwright and Chromium installed for responsive checks.

## Configuration and troubleshooting

The server reads process environment variables. To use an optional local .env file run `node --env-file=.env server.mjs`. Never commit this file.

| Setting | Local default or purpose |
| --- | --- |
| PORT and SITE_URL | 3000 and http://localhost:3000. Change both together and use the same browser origin for form submissions. |
| DATA | data directory containing site.db and user files |
| ADMIN_PASSWORD | Optional initial secret of at least 12 characters, required for a fresh production database |
| SMTP_URL, FROM, MANAGEMENT_EMAIL | Optional email delivery settings. Local enquiries remain available in Admin without SMTP. |
| NODE_ENV | Set to production only on a configured HTTPS deployment. |

- If npm cannot find package.json, open the extracted project folder. If PowerShell blocks npm.ps1, use npm.cmd instead of npm.
- If node:sqlite is missing, switch to Node 24 and run npm ci again. A SQLite experimental warning alone does not indicate a failed startup.
- If a port is busy, stop the previous process. The build needs port 3197, the local public preview needs 3210 and npm test needs 3987.
- For a missing admin page, check that you opened port 3000. Never delete an existing database to fix a login problem.
- Run `npm test` for isolated checks of roles, publishing, revisions, routes and leads. Optional Python browser tests assume Playwright and Linux Chromium. check.py and guide_test.py target a Node server on port 3197. The other browser tests use the public preview on port 3210.

## Source guide

| Files | Purpose |
| --- | --- |
| server.mjs, inner.mjs | Server, SQLite CMS, routes, page templates and navigation |
| capabilities.mjs, catalog.json, products.mjs | Capability groups, project examples, team data and products |
| public/ | Styles, browser scripts, media, fonts and translation dictionaries |
| build.mjs, export.mjs | Public export and legacy URL redirects |
| bundle.mjs, worker.mjs, edge-test.mjs | ChatGPT Sites bundle and local preview server |
| cloudflare.mjs, wrangler.jsonc | Cloudflare Worker and static asset configuration |

After pulling changes, run npm ci if the lockfile changed. Rebuild the public preview after editing source files. Generated folders sites, edge and .wrangler are intentionally ignored.


## Quick Git & Production Reference

### Push updates to GitHub

```powershell
git add .
git status   # verify data/, .env*, and node_modules/ are NOT listed
git commit -m "Describe your changes"
git push -u origin main
```

If updating the remote URL for the first time:

```powershell
git remote set-url origin https://github.com/hirdyanshpandey/website_briz_solution.git
git branch -M main
git push -u origin main
```

### Run locally

```powershell
npm ci
npm test     # optional backend check
npm start
```

- Website: http://localhost:3000/
- Admin: http://localhost:3000/admin (username: `admin`, initial password in `data/initial-password`)

### Go live in production (Node + SQLite CMS)

Set these environment variables on your Node 24+ server with persistent writable disk storage outside `public/`:

```dotenv
NODE_ENV=production
SITE_URL=https://yourdomain.com
PORT=3000
DATA=/var/data/briz
ADMIN_PASSWORD=<strong-12+-char-password>
SMTP_URL=smtps://user:pass@smtp.example.com:465
FROM=noreply@yourdomain.com
MANAGEMENT_EMAIL=info@solutionbriz.com
```

Then run `npm ci && npm start` behind an HTTPS reverse proxy (Nginx / Caddy / Cloudflare). When `NODE_ENV=production`, HSTS, `upgrade-insecure-requests`, strict CSRF origin validation, and static caching activate automatically.

---

<sub>Powered by [Hirdyansh Pandey](https://github.com/hirdyanshpandey)</sub>
