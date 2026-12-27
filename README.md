# Rajib Gupta’s portfolio

React and Vite render a single scrolling page. Express handles the contact form and serves the production build. Both run on the same public URL.

## Local setup

Use Node.js 22.17 or newer in the 22.x line, or Node.js 24. Run commands from the repository root. Windows PowerShell users can substitute `npm.cmd` for `npm`.

1. Run `npm ci` to install the versions in the lockfile.
2. Copy `.env.example` to `.env` using `Copy-Item .env.example .env` on first setup. You can skip this for a frontend preview.
3. Run `npm run server` in one terminal. Express listens on port 3000 by default.
4. Run `npm run dev` in another terminal and open the URL printed by Vite. Vite forwards /api requests to Express.
5. Run `npm test` for the local HTTP tests. They simulate Resend and send no real mail.
6. Run `npm run verify` before publishing. This runs tests, builds the site, checks asset paths and checks the generated HTML, JS and CSS for the configured Resend key.

## Where to edit

| Path | Purpose |
| --- | --- |
| client/src/data/portfolio.js | Profile, links, section labels, skills, project flows and credentials |
| client/public/ | Public files including profile.jpeg and any future resume PDF |
| client/index.html | HTML entry point, search title and description |
| client/src/main.jsx and App.jsx | Mount React, assemble sections and track active navigation |
| client/src/components/ | Navigation, animation, diagram and individual sections |
| client/src/styles.css | Colors, layout, focus states and responsive rules |
| server/server.js | Start Express and serve client/dist |
| server/routes/ | Configure rate limits and JSON parsing |
| server/validation/ | Define accepted fields with Zod |
| server/controllers/ | Send email and choose the HTTP response |
| server/contact.test.js | Exercise the contact endpoint with a mock email provider |
| vite.config.js | React plugin, frontend root and development proxy |

Replace profile.jpeg with a square image or set profile.photo to another public path. An empty photo value shows the architecture illustration. Only put material you want visitors to download in client/public.

The resume path is case-sensitive. Keep `client/public/Resume.pdf` and `profile.resume` in sync. The photo is also used as the favicon in client/index.html. Review the PDF for personal information and employer-specific wording before publishing. Supply the certificate verification URLs and the NovaCart demo if available. Missing links display Pending.

## Environment

| Key | Value |
| --- | --- |
| RESEND_API_KEY | Private Resend key with permission to send email |
| MAIL_FROM | Sender address on a domain verified with Resend |
| CONTACT_TO | Inbox that receives portfolio messages |
| PORT | Defaults to 3000. Keep the Vite proxy in sync if changed locally |
| TRUST_PROXY_HOPS | Defaults to 0. Set only when your host guarantees a fixed number of trusted proxies between visitors and Express |

Keep credentials on the server. Never prefix secrets with VITE_ or commit .env. Restart Express after editing the environment.

## What happens when a visitor submits

1. Contact.jsx posts JSON to `/api/contact`. The POST /contact label on the page illustrates the request lifecycle.
2. The route allows five attempts per IP per 15 minutes and caps JSON at 32 KB. The in-memory counter resets on restart and is local to each process.
3. Zod trims and checks the fields. A filled hidden website field fails validation. Invalid input returns 400 and excess requests return 429.
4. The controller sends plain text through Resend with a fixed recipient and sender. The visitor’s address goes in reply_to. No form data is stored in a local database.
5. A provider message ID triggers 201 and clears the form. This confirms acceptance, not final inbox delivery. Missing settings return 503. Provider errors and timeouts return 502. The form keeps the draft on error.

## Dependencies

React defines the components and React DOM mounts them. Lucide supplies SVG icons. The two Fontsource packages serve Inter and JetBrains Mono locally. Vite builds the client and its React plugin enables fast refresh. Express handles HTTP, express-rate-limit counts attempts and Zod checks input. Node supplies fetch, environment file loading and the test runner.

## Deploy on Render

1. Run `npm run verify` then `npm start`. Stop any existing server on port 3000 first. Check http://localhost:3000 or the port configured in .env.
2. Create an empty GitHub repository without an initial README. A private repository works if Render is granted access. Run the commands below from the project folder, substituting the repository URL from GitHub. Skip git init if main already exists.

```powershell
git init -b main
git add .gitignore .env.example .node-version README.md package.json package-lock.json vite.config.js client server
git status --short
git commit -m "Prepare portfolio for deployment"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

3. Open [Render](https://dashboard.render.com/), choose **New → Web Service**, connect GitHub and select the repository. Use the following settings.

| Setting | Value |
| --- | --- |
| Branch | main |
| Root directory | Leave empty |
| Runtime | Node, using the root .node-version file |
| Build command | `npm ci --include=dev && npm run verify` |
| Start command | `npm start` |
| Health check path | / |

4. Add RESEND_API_KEY, CONTACT_TO, MAIL_FROM and NODE_ENV=production in Environment. Leave PORT to Render. For production use a [verified Resend domain](https://resend.com/domains). The resend.dev sender is for testing. Keep the visitor address in reply_to.
5. Confirm how many trusted reverse proxies sit in front of Express and set TRUST_PROXY_HOPS accordingly. For one trusted proxy use 1. At 0, visitors behind a shared proxy can share one rate limit. Check rate limiting from two networks after deployment.
6. Choose an instance and deploy. A [free instance](https://render.com/docs/free) sleeps after 15 idle minutes, which can delay a recruiter's first visit.
7. Open the HTTPS URL, including on mobile. Verify the resume, profile, certificate and project links. Submit a message and check the inbox and reply address. A 201 confirms provider acceptance only. For 502 check Resend logs and sender verification. For 503 check the three mail variables.

For later updates, commit your changes and push to main. With automatic deploys enabled Render rebuilds the site after each push. See [Render web services](https://render.com/docs/web-services).
