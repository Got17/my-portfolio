# Portfolio baseline audit

**Observed:** 2026-11-03  
**Scope:** Current repository, rendered public portfolio, supplied Master CV, and the three linked project pages.  
**Result:** Baseline recorded for GitHub issue #1. This audit makes no application changes.

## Current application and delivery

- The site is a single-page React 19 application written in TypeScript and built with Vite 8. It uses custom CSS and CSS variables rather than a component library. The main content is in one app component; the header, footer, project card, timeline item, button, and theme hook are reusable pieces.
- Sections currently cover the hero, About, Projects, Experience, and Contact. Education is represented as an experience timeline item. The app has a light/dark toggle and a mobile navigation drawer.
- The package scripts provide `npm run dev`, `npm run build` (TypeScript build followed by Vite), `npm run lint`, and `npm run preview`. There is no test script.
- The Dockerfile runs `npm ci`, builds the app, and copies static output into Nginx. The compose file maps local port 8080 to container port 80. No hosting provider, production deploy command, CI workflow, or deployment trigger is documented in the repository. This does not establish how the live site is currently deployed.
- No robots file, sitemap, canonical URL, meta description, or Open Graph metadata is present. The HTML has a title and favicon.
- Repository PNG assets range from about 22 KB to 513 KB; the hero graphic is about 487 KB and the Budapest project image about 307 KB. No image optimization or performance measurement was performed.

## Rendered site and content

- The public portfolio loaded in Chrome on 2026-11-03. Its rendered section text and project descriptions matched the current source. The observed desktop view uses the dark theme. This was a desktop observation only.
- The first screen identifies the owner by name but does not state the Backend Developer role or Vientiane location. Its copy includes broad claims about robust/scalable architecture and secure integration.
- The About and Experience copy repeats some claims and names employer systems and infrastructure scope. The supplied CV instead describes the current role as Backend Developer Officer and gives high-level responsibilities. The job dates match. Keep future public copy at the CV's level unless the owner verifies both the wording and permission to disclose more specific employer work.
- The site identifies IntelliFactory and WebSharper, while the CV gives the role as F# Developer Intern and names the University of Dunaújváros. The current site uses a generic university description. The education dates and honors are consistent with the CV. The TDK first-place recognition is in the CV but absent from the page.
- The site lists a partial skill set. The CV additionally identifies TypeScript, JavaScript, Sequelize, SQL Server, authentication, transactions, migrations, Linux, Nginx, Docker, and Git. These are candidate skills to present, not evidence of mastery.

## Project evidence and disclosure

- **Budapest Gateway Platform:** The linked public website describes immigration and business services in Hungary and a client portal. This supports the public product context, not the owner's role, contribution, implementation stack, or project-specific engineering claims currently on the portfolio. The owner confirmed the project name is correct. Permission to publish detailed personal contributions was not established in this audit.
- **Lao Financial Statements Automation:** The linked page is reachable and identifies itself as a PVS internal portal for authorized employees. It presents a login screen, so the portfolio's current “Demo” label is inaccurate. Treat this as a private application overview, not a public demo. The current portfolio's implementation details are not supported by the public login page or the supplied CV. The owner confirmed the project name is correct; permission to publish specific workflow, security, or contribution details was not established.
- **WebSharper Code Review:** The Visual Studio Marketplace page is publicly reachable and describes an offline AI code-review extension for F# and WebSharper using local Ollama, optional bundled-reference search, and a separate Shadow Git history. The CV supports the owner's published extension contribution and first-place TDK award. Use “Published Extension” instead of “Demo.”
- The user confirmed the names of the three projects. This confirms naming accuracy; it does not by itself verify individual contribution claims or authorize disclosure of internal employer or application details.

## Accessibility, responsive behavior, links, and SEO

- The source includes a `main` region, section landmarks, an `h1`, descriptive image alt text, button focus-visible styling, mobile breakpoints, menu Escape handling, and body scroll locking while the mobile menu is open.
- The project card wraps the entire card in an anchor and places action buttons inside it. Nested interactive elements have unreliable keyboard and assistive-technology behavior; make the card a non-link container with separate links/buttons.
- Global smooth scrolling and entrance animations exist, but no `prefers-reduced-motion` override was found. The mobile drawer's off-screen keyboard behavior, full keyboard traversal, contrast, and narrow viewport layout were not tested.
- The Budapest Gateway, financial application login, and Marketplace destinations were opened. The contact buttons and GitHub/LinkedIn links were not activated. No complete broken-link crawl was performed.
- The live public desktop page is visually legible at the observed viewport. Lighthouse, performance, keyboard, screen-reader, zoom, and mobile checks were not run.

## Verification and limits

- Read the source, scripts, lockfile presence, Docker and compose configuration, static public files, and existing assets.
- Compared page content with the supplied CV and opened the live portfolio and all three project destinations on 2026-11-03.
- Did not run dependency installation, typechecking, lint, build, tests, Lighthouse, or automated accessibility checks. The local `node_modules` directory exists, but a passing build has not been established.
- Did not inspect project repositories or employer-owned systems. No confidential employer data or CV contact details are reproduced here.
- The supplied CV is the authorized source for the future download. It contains a personal phone number; publishing the PDF will expose that number as printed in the document.

## Handoff to implementation

1. Align hero, experience, education, recognition, skills, and contact content with the supplied CV and verified public facts.
2. Keep employer work at a high level unless owner verification and disclosure permission are explicit.
3. Present the financial application as an overview with a login destination, not a demo; use the extension's Marketplace page as its published destination.
4. Replace nested interactive project cards with distinct, keyboard-usable actions.
5. Add SEO metadata and crawl files, and honor reduced-motion preferences for smooth scrolling and entrance effects.
6. Verify mobile layouts, keyboard navigation, project links, CV download, build, and lint in the implementation ticket.

## Sources

- [Current portfolio](https://www.souvanxay.com/)
- [Budapest Gateway public site](https://www.budapestgateway.com/)
- [Lao Financial Statements Automation login](https://app.pvs-laos.com/login?from=%2F)
- [WebSharper Code Review Marketplace listing](https://marketplace.visualstudio.com/items?itemName=souvanxay.ws-code-review)
