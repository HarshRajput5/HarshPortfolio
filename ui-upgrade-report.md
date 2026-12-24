# Portfolio UI Upgrade Report

**Reviewed:** 24 December 2026  
**Scope:** Current Home page and the visible Skills/Projects UI at `http://localhost:5173/`, checked at desktop 1440 × 900 and mobile 390 × 844. This began as a recommendations report; the approved UI updates are now implemented, with content-dependent work left pending.

## Current impression

The forest-green and gold palette gives the site a recognizable starting point, the main navigation is easy to find on desktop, and the updated five-skill cards fit the mobile viewport without horizontal clipping. The UI still feels like a collection of template sections rather than one focused portfolio: repeated skill labels, a generic illustrated portrait, a single project CTA, dense project titles, and several competing shades of gold dilute the visual hierarchy.

**Overall UI assessment: 5/10.** The visual foundation is usable, but the first-screen message, project presentation, and contact path need more consistency and emphasis.

## Highest-priority UI fixes

Effort estimates: **S** = under half a day; **M** = about 1–2 days; **L** = several days or dependent on new content.

| Priority | Area | What to fix | Recommended UI change | Effort |
|---|---|---|---|---|
| High | Hero / first impression | The current headline says “Flutter App & Web Developer,” while the supporting text only describes Flutter mobile work. The current hero action goes to Projects rather than Contact. | Use one clear role headline and one short supporting sentence. Put **Contact me** first and **View projects** second. Suggested headline: **“Harsh Rajput — Mobile App, Web & Full-Stack Developer.”** Suggested support: **“I build useful mobile and web experiences, from interface design through development.”** | S |
| High | Mobile hero | At 390px, the portrait appears before the headline, and the H1 is 20.8px. That delays the role and makes the most important text easy to miss. | On mobile, place the role and CTA before the illustration. Increase the H1 to a readable display size (around 30–36px, adjusted to fit) and keep supporting text at a comfortable body size. | S |
| High | Project cards | Home shows three project cards with images, tags, and long titles; there is little visual distinction between a case study and a gallery thumbnail. Project details were skipped, so do not fill missing facts with invented copy. | Once you provide project facts, give each card a consistent hierarchy: project name, one-line purpose, your role, current technologies, result/capability, and only supplied links. Use a consistent image ratio and crop. Until then, keep the current content rather than inventing descriptions. | M |
| High | Contact conversion | Phone and email are now clickable in the footer, but the page still has no prominent contact action in the hero. “HIRE ME” is a decorative badge, not an action. | Make the hero’s **Contact me** CTA scroll to the contact section or open the email link. Either make “HIRE ME” functional or remove the badge. Keep the phone/email in one contact area; do not repeat them. | S |
| Medium | Visual consistency | Several golds are used across the site (`#e6b800`, `#ffc32b`, `#f5c242`, `#F6B93B`), along with multiple green shades, corner radii, and shadows. | Define a small set of shared color, spacing, radius, and shadow tokens. Use one gold for accents and one darker accessible gold for text on light backgrounds. Standardize card radii and shadow strength. | M |
| Medium | Skills presentation | The five requested categories appear in the Home skills cards and About badges, while the moving/ticker treatment and repeated labels add visual noise. | Keep one primary skills presentation: five aligned cards on Home and the full five-card list on Skills. Remove or simplify duplicated decorative labels so visitors see each skill once per section. | S |
| Medium | About section | The paragraph repeats the hero’s Flutter message. The floating skill badges cover the illustration, while the metrics compete with the About text. | Use a shorter About paragraph, a more intentional portrait/brand image, and a clear two-column layout on desktop that stacks cleanly on mobile. Keep the three confirmed metrics visually secondary with concise labels. | M |
| Medium | Tools / percentages | The tool cards display percentages such as 95% and 80%, which look precise but have no visible explanation. | Replace percentages with grouped technology names or remove them. If percentages are retained, define what they measure; otherwise they can reduce credibility. | S |
| Medium | Typography and layout | The site mixes system, Segoe UI, Inter, and an undeclared script font. Starter global styles also define generic heading, body, and button behavior. | Use one consistent font stack and type scale. Remove unused starter styles; establish a predictable page width and spacing rhythm so headings, cards, and buttons align across sections. | M |
| Low | Dark mode | The page is designed as a light interface; there is no complete dark theme. | Keep the light theme intentional for now. Only add dark mode if you want to support it across all surfaces, images, contrast states, and controls. | M |

## Suggested home-page flow

1. **Hero:** name, one focused role statement, brief supporting line, primary Contact me CTA, secondary View projects CTA.
2. **Selected projects:** three strongest projects, presented as consistent cards; add case-study detail only after factual project information is supplied.
3. **What I do:** the five approved categories—Mobile App Development, Web Development, Backend Development, Full Stack Development, and UI/UX.
4. **About:** concise introduction and working approach.
5. **Experience / proof:** confirmed experience metrics and any work history, certificates, or testimonials you choose to add.
6. **Technologies:** retain only tools you currently use; show names rather than unexplained skill percentages.
7. **Contact:** direct email and phone links with a clear final CTA.

## Visual direction

Use an **editorial product portfolio** style: generous but controlled whitespace, strong headings, a restrained forest-green/gold accent palette, and real product imagery as the main visual proof. Keep motion subtle and optional. A consistent project-card system and a personal, intentional hero image will make the site more memorable than adding large animations or decorative effects.

### Component guidance

- **Buttons:** one filled primary style for Contact me; one quieter outline/text style for View projects. Keep hover and keyboard-focus states visible.
- **Cards:** consistent image ratio, padding, title position, and tag treatment. Avoid long all-caps or sentence-length titles in card headers.
- **Sections:** use consistent maximum content width and vertical spacing. Avoid introducing another card style for every section.
- **Images:** choose an actual approved portrait or a deliberate branded illustration. The current cartoon has an `alt` name now, but its visual appearance may still read as a generic avatar.
- **Color contrast:** verify text/background pairs to WCAG AA. Use dark green or dark text on gold fills; avoid small gold text on white.
- **Responsive behavior:** keep the mobile hero text-first, cards full-width with safe side gutters, and navigation/CTAs reachable without horizontal scrolling.

## Suggested implementation sequence

1. Agree on the hero role line and CTA labels.
2. Set shared colors, typography, spacing, card, and button styles.
3. Rework the hero at desktop and mobile widths.
4. Simplify skills/About repetition and make the About section easier to scan.
5. Add the supplied project screenshots and concise descriptions to consistent cards; do not invent roles, outcomes, or links.
6. Rework the contact section and footer hierarchy.
7. Check contrast, keyboard focus, reduced motion, and widths from 320px through desktop.

## UI acceptance checklist

- A new visitor can identify your name, role, and contact action in the first screen.
- The mobile hero shows the role and primary CTA before decorative imagery.
- Five approved skills are presented consistently without adding unapproved categories.
- Project cards have consistent proportions and only factual text/links.
- Phone/email are visible once in the contact area and use their existing `tel:` / `mailto:` links.
- Typography, card corners, spacing, and color usage are consistent across sections.
- No content is clipped at narrow widths; buttons and links have visible keyboard-focus styles.

## Content dependency

You later supplied screenshot sets and short descriptions for Cipher, IoT Live Location, Quick Leads, and Stylish. These four projects now have screenshot galleries and concise descriptions. Your role, outcomes, and live/GitHub URLs were not supplied, so they remain omitted; the existing Logistics and Tradeview projects retain their previous content.

## Implementation status

The approved visual updates are in place: a responsive hero with a compact portrait tile beside the intro on mobile, a contact CTA, a custom HR navigation mark, consistent shared styling, featured projects before the skill cards, matching skill-page cards, and a simplified contact footer. The four supplied mobile projects now use local screenshot galleries on both the Home and Projects pages. The no-op social placeholders were removed rather than replaced with guessed URLs. No project roles, outcomes, links, testimonials, certificates, or other claims were invented.

Production build and ESLint pass. The Home, Skills, and Projects layouts were visually checked at desktop and mobile widths; the layouts have no horizontal overflow. Fuller case studies and real social links remain dependent on details you provide.
