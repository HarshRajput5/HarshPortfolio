# Portfolio Review — Harsh Rajput

**Reviewed:** 24 December 2026  
**Scope:** Home page and in-app Projects/Skills routes at `http://localhost:5173/`; desktop viewport 1440 × 900 and mobile viewport 390 × 844. Source review included the React components, route definitions, page metadata, and relevant styles.  
**Confirmed audience / conversion goal:** **Both recruiters and clients**; primary action: **contact me**. Per your clarification, keep promoted skills/services limited to technologies you currently use. You confirmed the listed totals (6+ projects, 5+ industries, 2+ years) are accurate.

## Scores at a glance

| Area | Score | Reason |
|---|---:|---|
| First impression | 4/10 | Name and Flutter/web positioning appear quickly, but the headline and supporting copy conflict; there is no clear contact CTA. |
| Visual design | 6/10 | The green/yellow palette and card system are recognizable, but the cartoon “John Doe” image and mixed content styles weaken the personal brand. |
| Content | 4/10 | The confirmed metrics are accurate, but the hero and supporting copy conflict; focus the offer and skills on your current technologies. |
| Projects | 3/10 | Project names and technologies are present, but there are no case studies, roles, outcomes, or usable project links. |
| Navigation and calls to action | 3/10 | The main CTA reaches Projects, not Contact; the home Skills CTA reaches a missing route; footer social links are placeholders. |
| Mobile responsiveness | 4/10 | The hero stacks, but the skills section has a 600px minimum width and is clipped on a 390px viewport. |
| Performance | 5/10 | The page is image-heavy and loads remote images/icons without visible lazy-loading or responsive variants. No lab/Core Web Vitals audit was run. |
| SEO | 4/10 | Page metadata exists, but social preview URLs are placeholders, the favicon is Vite’s, and the sitemap’s Skills URL does not match the app route. |
| Accessibility | 4/10 | Images use “John Doe” alt text, headings include two H1s on Home, placeholder links are announced as links, and the mobile drawer needs keyboard/focus review. |
| Trust and proof | 3/10 | You confirmed the project/industry/experience totals; the page still lacks project outcomes, work history, testimonials, certificates, and a resume. |
| Bugs / broken links / console | 4/10 | Confirmed unmatched `/service` route and dead `#` links; the fresh Home load had no console errors, but the invalid route emitted React Router warnings. |

## Findings and recommended fixes

Effort estimates are approximate: **S** = under half a day, **M** = about 1–2 days, **L** = several days or dependent on gathering content.

### 1. First impression

- **Home hero — unclear positioning (High, S).** The H1 says “Flutter App & Web Developer,” while its paragraph describes only Flutter mobile apps. The three consecutive identity statements repeat the name/role instead of stating a focused offer. For the both-audiences goal, make your current technologies and the work you want clearly visible; avoid implying web/UI/UX services unless those are part of your current offer.
  - **Suggested copy:**  
    **Headline:** “I’m Harsh Rajput, a Flutter developer for Android and iOS.”  
    **Supporting line:** “I build mobile apps with Flutter and the technologies I currently use. Explore selected work or contact me to discuss your project.”  
    List only your current, confirmed stack in the skills section; avoid adding technologies just for search terms.
- **Hero CTA — not aligned to the requested action (High, S).** “View My Portfolio” navigates to Projects, while the visual “HIRE ME” badge is not interactive. There is no direct contact action in the first screen.
  - **Suggested CTA labels:** Primary: “Contact me about a project”; secondary: “View selected work”. Make the “HIRE ME” label either a real contact link or remove it.
- **Hero portrait — placeholder identity (High, S).** The illustration is labelled `John Doe` in the hero, navbar, and About section. It looks like a stock/avatar illustration rather than a verified photo of Harsh. Replace it with a current, professional photo you approve, or use a neutral monogram/abstract visual with accurate alt text.

### 2. Visual design

- **Home across sections — style is recognizable but not fully cohesive (Medium, M).** The forest-green/gold palette and rounded cards provide a base identity; however, the illustrated avatar, decorative service ticker, floating skill labels, tool percentages, and project cards compete for attention. Simplify decorative elements so project evidence and contact actions lead.
- **Mobile hero — heading hierarchy is too small (High, S).** At widths up to 600px, `.hero-content h1` is set to `1.3rem` (about 21px). The mobile screenshot shows the illustration before the headline, so visitors see the picture before learning the role. Increase the mobile H1 to a readable display size and show a short role/offer before or alongside the portrait.
- **Color contrast — verify and adjust gold text (Medium, S).** Several gold/yellow colors are used for text on white/light backgrounds. Check each actual text/background pair against WCAG AA (4.5:1 for normal text; 3:1 for large text) and darken gold text where needed. Preserve brighter gold for fills or accents where contrast is sufficient.
- **Dark mode — no designed dark theme (Low, M).** The page uses a fixed light palette; `color-scheme: light dark` in the base stylesheet does not implement a coordinated dark theme or toggle. Either intentionally support `prefers-color-scheme` with tested tokens or remove the implication of a supported dark scheme.
- **Typography — inconsistent declarations (Low, S).** The site primarily uses system/Segoe UI stacks; the footer specifies Inter and the signature requests Dancing Script, but no local or web font setup is evident. Choose one loaded font family (or a system stack) and a consistent type scale; avoid adding font downloads unless the visual gain justifies them.

### 3. Content

- **About — broad claims without context (High, S).** The paragraph repeats the hero and lists Flutter, Firebase, Hive, MQTT, Clean Architecture, BLoC/GetX, and broad performance claims without connecting them to a real project. Keep only technologies and approaches you currently use, and use project examples to support them.
  - **Suggested copy:** “I’m a Flutter developer focused on Android and iOS apps. I build with the technologies I currently use and focus on dependable, easy-to-use mobile experiences.” Add a short list of your current stack; remove outdated or unused items.
- **About stats — improve wording and context (Medium, S).** You confirmed that 6+ projects, 5+ industries, and 2+ years are accurate. Retain the figures, correct the grammar, and name the industries if they can be shared so the count has context.
  - **Suggested labels:** “6+ projects completed”; “Worked across 5+ industries” (or “5+ industries served” if that describes the work); “2+ years of experience.” Add dates/context if useful.
- **Skills/services — align with current technologies (Medium, S).** Website development and UI/UX design are advertised alongside Flutter. Keep these only if they are part of your current offer and use current technologies; prioritize the work you want recruiters and clients to contact you about.
- **Copy cleanup (Low, S).** Use “IoT” rather than “Iot,” “AdMob” rather than “Admob,” and “REST API” rather than “Restful API.” Change “Project Completed” to “Projects completed.” The IoT project title can be more readable: “IoT app with live location and Google Maps integration” (confirm Google Maps is the product actually used).

### 4. Projects

- **Home and Projects cards — titles and technology tags are present; add case-study depth (High, M).** I checked the live `/projects` page and the rendered project component. Beneath each image, the current cards show category/technology tags and a project title. I did not find additional descriptive copy, your role, project outcomes, or live/GitHub links in those cards. Keep the existing project information; if more detail is intended, it is not visible in the current rendered page.
  - **Recommended case-study structure:** “**Problem:** [who needed what]. **My role:** [what you personally built/designed]. **Built with:** [current technologies used]. **Outcome:** [measured result, or a specific shipped capability if no metric can be shared].” Add links only where public and authorized.
  - **Do not invent project results.** Add screenshots from real app screens (with permission and any private data removed); label them with accurate, descriptive alt text.
- **Projects page — nonfunctional “Load More Projects” button (High, S).** It appears below all six listed projects, but has no handler and cannot load or reveal anything. Remove it if all projects are already shown, or implement real pagination/loading with a truthful label.
- **Projects page — clarify project names (Medium, S).** “Gaming application with earning using Admob” and “Quick Leads - QR Code Scanner Mobile Application” read like descriptions, not polished case-study titles. If these are the real names, style them consistently; otherwise use short descriptive titles, such as “Ad-supported mobile game” and “Quick Leads — QR lead capture,” only if accurate.
- **Home listing — choose strongest work (Medium, S).** Only three of six projects appear on Home. Select the projects most relevant to your target visitors and link each card to a detail section/page, demo, or repository as appropriate.
- **Screenshots reviewed:** Desktop first fold shows the hero and illustration; mobile first fold shows the illustration, small hero text, CTA, and the beginning of Skills. The portfolio review was conducted in the live browser; the available screenshot capture was visual-only, so there are no screenshot image files embedded in this report.

### 5. Navigation and calls to action

- **Home “View All Skills” — broken route (High, S).** Clicking the button navigates to `/service`, but the router defines `/skills`, not `/service`. I reproduced the click: React Router logged “No routes matched location `/service`” and the route showed no page content.
  - **Fix:** Route this button and the three “Learn more” links to the existing `/skills` page, or define the intended `/service` route and use it consistently. Remove the `href="#"` fallback from the “Learn more” links.
- **Footer contact — details are present but not actionable (High, S).** The phone number, email, and location are already displayed in the portfolio. The phone and email render as plain text; make them usable links with `tel:+919824156034` and `mailto:rajputharsh9825@gmail.com`. No need to add duplicate contact details.
- **Footer social icons — placeholder destinations (High, S).** Four icons point to `#`; they do not identify or open real profiles. Replace with verified profile URLs and accessible names, or remove icons for profiles you do not want to share.
- **Footer navigation — section links need an explicit target (Medium, S).** Home/About/Contact links in the footer point to `/` and rely on route state for scrolling. Test these from both Home and other routes, and use clear section anchors/links so direct navigation and browser history behave predictably.
- **Mobile menu — keyboard and state semantics (Medium, S).** The hamburger has an accessible label, but the drawer does not expose expanded state, and source review shows no focus management or Escape-key close behavior. Make the trigger expose `aria-expanded`/`aria-controls`, move focus into the open menu, return focus on close, support Escape, and ensure closed links are not tab stops.

### 6. Mobile responsiveness

- **Home Skills section — clipped content (High, S).** At a 390px mobile viewport, `.services-section` sets `width: 100vw` and `min-width: 600px` below 900px. The section extends beyond the viewport; the page’s `overflow-x: hidden` hides the excess instead of making it usable. This affects the heading/button and service cards.
  - **Fix:** Remove the mobile `min-width: 600px`, constrain sections/cards to the available width, and use responsive padding. Test at 320px, 375px, 390px, and 768px; check that no important content is hidden and no horizontal scrolling is required.
- **Header — inspect narrow widths (Medium, S).** The mobile screenshot shows the logo and hamburger, but layout measurements also found the header can extend beyond the viewport. Reduce horizontal padding/gaps or allow the logo text to shrink at narrow widths; test the full 320–390px range.
- **Projects cards — mobile crop and density (Medium, S).** Cards use 300px-tall fixed images even on small screens. Confirm the important content remains visible and use a deliberate crop/aspect ratio; provide screenshot images at appropriate sizes rather than forcing a tall fixed crop.

### 7. Performance, SEO, and accessibility

#### Performance — 5/10

- **Home images and tool icons — remote dependencies (Medium, M).** Portrait and project images load from Firebase Storage, while tool icons load from jsDelivr. All observed page images loaded in the review, but every external host adds dependency/latency risk. Self-host optimized assets where practical, use correctly sized WebP/AVIF variants, and provide dimensions to avoid layout shift.
- **Below-the-fold assets — defer loading (Medium, S).** The Home page contains multiple large illustrations/project images. Add lazy-loading for non-critical images, keep the hero image eager/appropriately prioritized, and inspect actual transfer sizes and Largest Contentful Paint with Lighthouse/WebPageTest before claiming performance.
- **Audit limitation:** No Lighthouse run, production build measurement, or Core Web Vitals data was collected. Treat the performance score as a source/visual-review estimate, not a measured speed grade.

#### SEO — 4/10

- **Social preview metadata — placeholder URLs (High, S).** `og:url`, `og:image`, and `twitter:image` use `your-portfolio-url.com`; shared pages will have incorrect preview metadata. Replace with the verified canonical domain and a real preview image.
- **Favicon — template branding (Medium, S).** `index.html` still loads `/vite.svg`. Replace it with a Harsh/portfolio favicon and ensure the asset exists.
- **Sitemap — route mismatch (Medium, S).** `public/sitemap.xml` lists `/service`, but the app route is `/skills`. Correct the sitemap to the canonical live URLs and production domain; do not index local URLs.
- **Search snippet — focus the description (Medium, S).** Metadata lists Flutter, Android, iOS, React, and website development broadly. Use a truthful, narrower description based on the work you want recruiters/clients to find. Suggested: “Harsh Rajput is a Flutter developer building Android and iOS apps with Flutter, Dart, and Firebase. Explore selected projects and get in touch.” Keep only claims you can support.
- **Production SEO check:** Confirm canonical URL, title/description per route, social share preview, and indexing behavior after deployment. A sitemap alone does not guarantee indexing.

#### Accessibility — 4/10

- **Image alternatives (High, S).** The avatar images have `alt="John Doe"` although the page is for Harsh. Use an accurate description if the image is a real portrait; if decorative, use empty alt text. Project image alts currently repeat long project titles rather than describing screenshots.
- **Heading structure (Medium, S).** Home renders an H1 for the hero and another H1 for About. Use one page-level H1 and make the About heading an H2; confirm headings on Skills/Projects follow a logical order.
- **Placeholder and icon links (High, S).** `href="#"` links are announced as links but have no destination/action. Replace them with actual destinations or non-link text; give each icon-only social link a name such as “Harsh Rajput on [platform]”.
- **Mobile drawer (Medium, S).** Add expanded state, focus entry/return, Escape handling, and ensure hidden menu content is removed from keyboard navigation. Test with keyboard and a screen reader.
- **Color contrast (Medium, S).** Audit gold/yellow text against its light backgrounds and gray body copy against each background; adjust tokens to meet WCAG AA. Do not rely on color alone to communicate state.
- **Document language (Low, S).** `index.html` sets `lang="en"`, which is appropriate if English is the page language; retain/update only if the site’s primary language changes.

### 8. Trust and proof

- **Experience and credibility — evidence is absent (High, M).** No work history, role/employer context, testimonial, certificate, or resume link appears. Add only verifiable evidence that you have permission to publish.
  - **Recommended additions:** concise experience entries (organization/client only if shareable, dates, role, contribution); selected certificates with issuer/date/credential link; a resume download; and real testimonials with names/roles only after permission.
- **Metrics need substantiation (High, S).** The page lists 6+ projects, 5+ industries, and 2+ years, but gives no context. Confirm the numbers and define exactly what they count; otherwise remove them.
- **Real-person identity (High, S).** Replace the “John Doe” placeholder graphic/alt text with an approved personal photo or a deliberate non-personal brand mark.

### 9. Bugs, broken links, and console

- **Confirmed route bug:** Home “View All Skills” lands on `/service`, which has no route. The in-app route `/skills` does render the Skills page.
- **Confirmed dead links:** Footer social icons and service “Learn more” links use `#`.
- **Confirmed no-op control:** Projects “Load More Projects” button has no click behavior.
- **Contact affordance:** phone/email are text rather than `tel:`/`mailto:` links; this is a usability failure, not a broken URL.
- **Console:** A fresh Home reload produced no browser console/page errors. The invalid `/service` navigation produced React Router “No routes matched” warnings. I did not test every external/social URL because the links are placeholders.
- **Direct route test:** `/projects` loads and shows six cards. Home displays three of those six.

## Suggested home-page section order

1. **Hero:** focused role, concise offer, primary contact CTA, secondary selected-work CTA.
2. **Selected work:** 2–3 strongest verified case studies with role, stack, and results/capabilities.
3. **Services / expertise:** only the work you want to be hired for, backed by examples.
4. **About:** concise personal introduction and working approach.
5. **Experience and proof:** employment/freelance timeline, verified achievements, certificates/testimonials where available.
6. **Technical skills:** grouped technologies with evidence; remove unsupported skill percentages.
7. **Contact CTA:** direct email/phone links and any verified professional profiles.
8. **Footer:** compact navigation, working social links, location/time zone if useful, and current copyright year.

## Three lightweight design ideas to make the site memorable

1. **A distinctive project “cover” system:** use real app screenshots in consistent device frames with a small, restrained green/gold label for role and stack. This creates a recognizable portfolio signature without animation or heavy media.
2. **One strong, real personal portrait:** use a properly cropped, compressed photo with a simple brand-color shape behind it. It creates a more credible human connection than a generic avatar and adds little page weight when optimized.
3. **A Flutter/mobile visual motif:** use a subtle grid or connected-node motif inspired by app architecture, applied as a lightweight CSS background or SVG accent in the hero and case studies. Keep it static or reduced-motion-friendly; avoid video, large 3D effects, and scroll-jacking.

## Step-by-step upgrade plan

1. **Apply the confirmed brief:** write for both recruiters and clients, use “Contact me” as the main action, retain the confirmed totals, and promote only technologies you currently use.
2. **Fix broken interactions first:** correct the `/service` route mismatch, remove/implement the no-op Projects button, replace all `#` links, and make email/phone actionable.
3. **Rewrite the first screen:** use a consistent Flutter/mobile position, add a “Contact me” CTA, and ensure the hero statement is readable on mobile.
4. **Build evidence-rich project entries:** retain the existing titles and technology tags; add the problem, your role, and outcomes/capabilities if they are not already included elsewhere. Use only current technologies and real screenshots. Add live/repository links only when available and approved.
5. **Repair responsive layout:** remove the 600px mobile minimum width, fix header overflow, adjust mobile type scale and image crops, and test 320px–1440px widths.
6. **Improve trust and accessibility:** replace placeholder imagery/alt text, correct heading order, make the drawer keyboard-accessible, check contrast, and add verified experience/certificates/testimonials/resume material.
7. **Polish metadata and assets:** use a real favicon and canonical/social URLs, correct the sitemap, optimize and lazy-load non-critical images, and standardize typography/colors.
8. **Re-test before release:** verify all routes and links, test keyboard and mobile interactions, run an accessibility check and Lighthouse on the production build, and check console/network errors.

## Remaining details to verify before implementation

- The live Projects page currently renders each project image, category/technology tags, and title. If you mean additional project descriptions elsewhere on the site, they were not visible in the rendered `/projects` page checked for this review; share the section/page location if you want it included.
- The phone, email, and location are already displayed; this review recommends making phone/email clickable rather than repeating them. The four social icons currently point to `#`.
- I did not find a resume, certificates, or testimonials on the reviewed Home/Projects pages, and the portrait images are labelled “John Doe.” If these are present elsewhere in the portfolio, they were not surfaced on the pages reviewed.
- Keep the skills list limited to technologies you currently use; review the existing list for anything outdated before implementation.

No application code was changed for this review; this document was updated with your clarifications.
