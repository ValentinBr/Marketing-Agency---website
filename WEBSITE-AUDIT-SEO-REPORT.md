# Programmatica website: before-and-after audit and discoverability report

**Assessment date:** 16 November 2026  
**Site reviewed:** `https://programmatica.eu/` and the current local website source  
**Purpose:** Compare the initial website with the revised local implementation, document the search and AI-discovery work, and identify what still needs to happen before the new site is live.

## Executive summary

The original page looked polished but described a generic “Northstar” agency, not the independent senior programmatic specialist in the supplied CV and founder-discovery document. Its services, brand, contact address, decorative San Francisco coordinates, and audience messaging did not accurately reflect Programmatica’s intended agency-partner model.

The revised local page positions Programmatica as **senior, hands-on, white-label programmatic support for advertising and media agencies**. It leads with campaign management and flexible trading capacity, clarifies that the agency retains its client relationship, and uses the supplied CV to present relevant experience. The page is static HTML with one JavaScript module registry for optional interactions, rather than a JavaScript-rendered content shell.

**Important launch blocker:** At the time of this check, the public `programmatica.eu` homepage still served the old “Northstar” page. Both the apex and `www` addresses did so. The public `/robots.txt` and `/sitemap.xml` returned 404 responses. The revisions described in this report are present in the workspace but have **not** been confirmed as deployed to the public domain.

## Before-and-after scorecard

Scores are qualitative audit judgements, not search rankings, traffic figures, or performance measurements. “Before” repeats the earlier audit assessment; GEO/AEO has been assessed retrospectively because it was not given a separate score there. “After” assesses the revised **local source**, not the stale public deployment.

| Area | Before | After | Evidence and remaining gap |
|---|---:|---:|---|
| Positioning and messaging | 2/10 | 8/10 | The hero now identifies senior programmatic support for agencies and the white-label model. Still needs final confirmation of the specialist’s public name and positioning wording. |
| Credibility | 1/10 | 7/10 | Adds CV-based experience, platform familiarity, professional context, and LinkedIn. Verify all numbers and public-use permissions; no independent client case studies or testimonials are present. |
| Service architecture | 2/10 | 8/10 | Prioritises white-label campaign management and trading support, with audits, programmatic planning/strategy, and DSP onboarding/training as supporting services. The one-page layout does not yet provide individual service landing pages. |
| Conversion | 1/10 | 6/10 | Adds multiple relevant contact prompts and direct LinkedIn links. There is still no confirmed business email, form, booking option, or inquiry tracking. |
| UX and information architecture | 6/10 | 8/10 | Adds a clearer agency buyer journey, service hierarchy, collaboration steps, About information, and practical FAQs. It remains one long page. |
| Visual design | 6/10 | 7/10 | Retains the restrained palette and typography; removes fictitious geography and “live” signals. Orbital visuals are still decorative and may not feel as distinctive as a genuine professional portrait. |
| Responsive behavior | 6/10 | 8/10 | Verified locally at widths from 390px to 1280px with no horizontal overflow; mobile navigation has an explicit tablet breakpoint. |
| Accessibility | 7/10 | 8/10 | Native content, one H1, labeled navigation, keyboard-operable menu and FAQs, visible keyboard focus, reduced-motion support, and a no-JavaScript fallback. A full assistive-technology audit is still outstanding. |
| Technical foundation | 6/10 | 8/10 | Content is available in initial HTML; browser interactions remain separated into small modules. There is still no build pipeline or automated test suite. |
| Technical/on-page SEO | 2/10 | 6/10 | Adds domain metadata, canonical, sitemap, robots rules, semantic page content, and structured data in source. Public deployment, indexability, redirects, and Search Console are unverified or currently failing. |
| GEO/AEO readiness | 2/10 | 6/10 | Adds explicit entity/service descriptions, concise answers to buyer questions, crawlable HTML, and an OAI-SearchBot policy. Inclusion in any AI answer is not guaranteed or measured. |

### Interpretation

The largest gains are in commercial clarity, service hierarchy, and accurate credibility. Discoverability has improved **in the code**, but effective SEO cannot be claimed while the live domain shows the old page and has no public sitemap or robots file. Conversion is also only partially solved: LinkedIn is a real route to the specialist, but a professional business email would make first contact easier for agency procurement and project leads.

## What changed on the site

### Positioning and copy

- Replaced the generic agency claim with **“Senior programmatic support. Under your brand.”**
- Made agencies the primary audience; direct advertisers are explicitly secondary.
- Explained the white-label arrangement: the agency retains the client relationship and leads strategy while Programmatica provides scoped delivery.
- Prioritised two core services: white-label campaign management and flexible trading support.
- Added supporting offers for DSP audits/troubleshooting, programmatic planning/strategy, and DSP onboarding/team training.
- Listed current platform experience as Display & Video 360, Amazon DSP, Adform, and other small independent DSPs; legacy DSP names are not presented as current offerings.
- Added practical answers to five agency-buyer questions.
- Removed the fictitious Northstar identity, placeholder email, fabricated location coordinates, and simulated “live audience” indicators.

### Credibility safeguards

The page uses professional experience and campaign examples stated in the supplied CV. It does not publish named former clients, invented testimonials, or guaranteed results. It includes a note that past employers are listed for professional context, not endorsement.

Before publication, confirm that “Margareta Marza” is the preferred public spelling and approve the precise use/context of “10+ years,” six Northern European markets, and 300+ simultaneous campaigns. LinkedIn automated access was blocked during this review, so profile text and name spelling were not independently checked.

## SEO, GEO, AEO, and related work applied

**SEO** (search-engine optimisation) helps search engines crawl, understand, and present pages. **AEO** (answer-engine optimisation) and **GEO** (generative-engine optimisation) describe efforts to make useful, attributable information easier for answer engines and generative search experiences to find and interpret. They are not separate ranking switches; the durable foundation is accessible, accurate, people-first content and sound technical SEO. Google states that its AI search features require no special AI markup or separate “AI text files.” [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features).

### On-page relevance and search snippets

- **Descriptive page title:** `Programmatica | Senior Programmatic Support for Agencies`
- **Concise meta description:** describes white-label campaign management, flexible trading support, media agencies, and direct access to an experienced specialist. Search engines may choose a different snippet; a meta description is not a guaranteed display.
- **Single descriptive H1:** states the primary benefit and white-label model.
- **Service hierarchy:** gives campaign management and trading support the most prominence; supporting work is secondary.
- **Natural buyer-language coverage:** uses terms such as “white-label programmatic campaign management,” “programmatic trading support,” “DSP audits,” and “outsourcing” in relevant visible copy—not as keyword lists.
- **Specific internal link text:** service, About, process, and contact links describe their destinations and use ordinary HTML anchors.
- **Question-led answers:** five visible FAQ entries directly answer agency questions about white-label work, outsourcing, platforms, remote collaboration, and starting a conversation. They are plain HTML `<details>` elements, not hidden AI-only copy.

These are intent-based copy choices, **not claims of verified search demand**. The earlier market scan did not have keyword-planner or Search Console data, so it reported no search-volume or difficulty figures.

### Crawlability, canonical URL, and sitemap

- **Static, server-delivered page content:** core copy and navigation now exist in the HTML before JavaScript runs. JavaScript controls only the menu, scroll reveals, and copyright year; if JavaScript fails, the page content remains visible and the mobile navigation has a CSS fallback.
- **Canonical URL:** `https://programmatica.eu/` is the declared preferred URL in the HTML. Canonical annotations are signals, not enforcement; the host should also redirect HTTP to HTTPS and `www.programmatica.eu` to the chosen apex domain.
- **Canonical-host redirects:** Apache `.htaccess` now redirects HTTP and `www` requests to `https://programmatica.eu` with a permanent 301 before other routes. This must be deployed and verified on all four hostname/protocol variants; if OVH's TLS proxy does not expose HTTPS through `%{HTTPS}`, use OVH support or hosting controls to configure the redirect without creating a loop.
- **Open Graph URL and site name:** identify the preferred domain and Programmatica when pages are shared.
- **Favicon:** a compact SVG brand mark is linked from the homepage head for browser tabs and bookmarks.
- **XML sitemap:** `sitemap.xml` lists the single canonical homepage. Section anchors are not separate pages and are therefore not separate sitemap URLs.
- **Agent discovery response links:** Apache `.htaccess` adds RFC 8288 `Link` headers for a machine-readable service profile (`rel="describedby"`) and the XML sitemap (`rel="sitemap"`). The profile is served as `agent-info.json`. These headers require Apache `mod_headers` and `AllowOverride FileInfo`, and should be confirmed on the deployed homepage response.
- **Markdown content negotiation:** Apache `.htaccess` internally serves `index.md` as `text/markdown` for homepage requests whose `Accept` header includes `text/markdown`; ordinary browser requests continue to receive `index.html`. The response merges `Vary: Accept` so caches distinguish the representations. This requires Apache `mod_rewrite`, `mod_mime`, `mod_headers`, and suitable `.htaccess` overrides. No token-count header is set because a reliable count is not generated. Verify response headers after deployment.
- **Search for Agents:** Apache rewrites `/.well-known/search` to `agent-search.php`, which ranks sections parsed from `index.md` and returns Markdown with an `Accept-Query: q` header. HTML meta tags and Markdown YAML front matter advertise the endpoint. Search results are limited to the single homepage because it is currently the site's only public page. This requires PHP and `mod_rewrite` on the host.
- **Robots policy:** `robots.txt` allows general search crawling and OAI-SearchBot, advertises the sitemap, and disallows GPTBot. OpenAI documents OAI-SearchBot for ChatGPT search and GPTBot for potential model-training crawls as separate controls; this configuration permits search discovery without opting into GPTBot training crawls. Change the policy if that is not your preference.
- **Content Signals:** the wildcard robots group declares `ai-train=no`, `search=yes`, and `ai-input=no`, expressing the owner's preferences for model training, search use, and AI input/retrieval use. These signals communicate preferences; they are not technical access controls and depend on services honoring them.
- **No fabricated timestamps, alternate URLs, or blocked assets** are added to the sitemap/robots rules.

Google describes a self-referencing canonical and a sitemap as signals for canonicalisation; neither guarantees indexing. See [canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) and [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

### Structured data and entity clarity

A JSON-LD graph describes:

- The **WebSite** at the production URL.
- **Margareta Marza** as a senior programmatic specialist, connected to the supplied LinkedIn URL, with CV-supported topics and languages.
- The white-label campaign management **Service**, its agency audience, brand name, and European service area.

Structured data is intended to clarify visible facts and the relationship between the site, specialist, and service. It does **not** guarantee a rich result, AI citation, ranking, or inclusion. Keep it accurate and validate it with Google’s [Rich Results Test](https://search.google.com/test/rich-results) and a Schema.org validator after deployment. No FAQ rich-result markup was added; the FAQs are useful visible content, not a promise of special result treatment. Google’s [structured-data introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) explains that markup should describe content visible on the page.

### GEO/AEO trust and answerability

- Names the specialist and gives a direct professional profile link, helping users and crawlers connect the offer to its practitioner.
- Defines the agency audience, the service deliverables, the white-label operating relationship, supported platforms, and remote collaboration in plain language.
- Answers likely buyer questions in full, crawlable text instead of relying on animation, icons, or client-side rendering.
- Disallows the GPTBot training crawler while allowing OAI-SearchBot search crawling; this is a crawler-access choice, not a ranking method. OpenAI explains the distinction in its [crawler documentation](https://developers.openai.com/api/docs/bots).
- Does **not** add an `llms.txt` file or claim that a special “GEO” schema is necessary. Google explicitly says there is no special AI schema or extra AI text file required for its AI search features.

No technique can guarantee that Google, ChatGPT, Perplexity, or another system will crawl, index, cite, or recommend this site.

### UX, accessibility, and performance foundations

These are supportive of organic search and conversion, but are **not direct ranking guarantees**:

- Semantic `header`, `nav`, `main`, `section`, and `footer` landmarks and a clear heading structure.
- Keyboard-operable navigation with Escape handling, focus-visible outlines, native expandable FAQs, and a skip link.
- Reduced-motion CSS and decorative graphics excluded from assistive-technology reading.
- Responsive layouts tested locally across mobile, tablet, and desktop sizes.
- No extra runtime dependencies, tracking scripts, or chat widget added.

No Lighthouse run, Core Web Vitals field data, page-speed test, accessibility conformance audit, or structured-data validator report has yet been produced.

## Market and keyword evidence limits

A focused scan reviewed publicly available provider pages for [Programmads](https://www.programmads.com/press-releases/programmads-trading-launch-france-white-label-trading-desk), [Adnami managed services](https://www.adnami.io/managed-services), [BidTheatre](https://www.bidtheatre.com/), and [MiQ](https://www.wearemiq.com/). Programmads explicitly describes a white-label trading-desk offer for agencies; the other examples are adjacent managed-service, self-service, or larger-partner models, not all direct white-label peers.

The scan identified plausible commercial-intent themes such as “white-label programmatic campaign management,” “outsourced programmatic trading,” and “programmatic consultant for media agencies.” These are **research hypotheses**, not verified customer queries, rankings, search volumes, or keyword difficulty. Search Console and keyword-planner evidence will be needed to prioritise them.

## Live-domain check and launch blockers

At the time of review, public fetches showed:

1. `https://programmatica.eu/` and `https://www.programmatica.eu/` returned the **old Northstar page**, not the revised Programmatica page.
2. `https://programmatica.eu/robots.txt` and `https://programmatica.eu/sitemap.xml` returned **404**.
3. This workspace has not been published or verified as the live site. Consequently, the new canonical, sitemap, crawler rules, metadata, structured data, and copy should be treated as **prepared in source, not live**.

**Follow-up check (15 December 2026):** The homepage still returned no `Link` response header. `/sitemap.xml` returned 200, but `/agent-info.json` returned 404, so the service-profile target must be deployed alongside `.htaccess` before advertising it.

Do not treat robots.txt as access control. The workspace contains source PDFs, including the founder-discovery document; make sure private discovery material and CV source files are excluded from the public deployment. A robots rule cannot protect a publicly served file.

### Prioritised next steps

| Priority | Action | Why |
|---|---|---|
| **P0 — before launch** | Publish the revised build to `https://programmatica.eu/`; configure HTTPS and a single canonical host, redirecting `www` to the apex URL. | The public domain currently conflicts with the new brand and messaging. |
| **P0 — before launch** | Ensure `robots.txt` and `sitemap.xml` return 200 and that neither the hosting/CDN nor an HTTP header blocks indexing. Exclude both supplied PDFs and any private working files from the deploy artifact. | Crawlability and confidentiality cannot be established from source files alone; robots.txt is not a privacy control. |
| **P1 — after launch** | Confirm the homepage response includes the `describedby` and `sitemap` `Link` headers, and that `agent-info.json` returns valid JSON. | Header behavior depends on Apache `mod_headers`, `AllowOverride FileInfo`, and cannot be verified from local static files alone. |
| **P1 — after launch** | Request the homepage with `Accept: text/markdown` and confirm `Content-Type: text/markdown`, the Markdown body, and `Vary: Accept`; request without that header and confirm HTML remains the default. | Content negotiation depends on Apache modules and `.htaccess` overrides and cannot be verified from local static files alone. |
| **P1 — after launch** | Verify `GET /.well-known/search?q=planning` returns relevant Markdown results and the `Accept-Query` header; check that HTML and Markdown page advertisements point to this endpoint. | Search for Agents is implemented as a small local index over the one-page site's Markdown source, not a hosted AI Search index. |
| **P1 — after launch** | Verify domain ownership in Google Search Console and Bing Webmaster Tools, submit the sitemap, inspect the canonical URL, and monitor page indexing and search queries. | No crawl, indexing, or organic-performance evidence is currently available. |
| **P1 — after launch** | Run Lighthouse/PageSpeed, accessibility checks, link checks, and structured-data validation on the deployed URL. | Browser smoke checks do not replace production performance and accessibility testing. |
| **P1 — before outreach** | Confirm public name spelling, validate experience metrics and permissions, and add a real business email if available. | Accurate identity and low-friction contact support agency due diligence and qualified inquiries. |
| **P2 — after baseline data** | Review Search Console query and conversion data; decide whether dedicated service pages, additional FAQs, a portrait, or an insights article would merit adding. | One homepage is appropriate to start, but the decision should follow evidence rather than assumed keyword demand. |

## Sources and reference guidance

Official guidance checked on 16 November 2026:

- [Google Search technical requirements](https://developers.google.com/search/docs/essentials/technical): crawling access, successful responses, indexable content; eligibility does not guarantee indexing.
- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide): people-first discoverability fundamentals and no guaranteed rankings.
- [Google title-link guidance](https://developers.google.com/search/docs/appearance/title-link): descriptive, concise titles and a clear primary heading.
- [Google snippets and meta descriptions](https://developers.google.com/search/docs/appearance/snippet): snippets are selected automatically and may differ from the meta description.
- [Google crawlable-link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable): use real anchor elements with meaningful text and an `href`.
- [Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) and [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
- [Google robots.txt guidance](https://developers.google.com/search/docs/crawling-indexing/robots/intro): robots.txt controls crawler access, not secure/private access or reliable deindexing.
- [Google AI features and websites](https://developers.google.com/search/docs/appearance/ai-features): existing SEO fundamentals apply; no separate AI text file or special schema is required for AI Overviews/AI Mode.
- [Google structured-data introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data): use accurate markup that describes visible page content.
- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots): distinguishes OAI-SearchBot search crawling from GPTBot training-related crawling.

Competitor pages are linked in the market section above. Provider descriptions are self-published and were not treated as independently audited performance evidence.
