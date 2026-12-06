# MASTER PROMPT: BUILD FOOT.ORACLE
## Premium Mobile-First Football Analytics Landing Page

Act as a world-class team composed of:
- Senior UI/UX Designer
- Senior Frontend Engineer
- Full-Stack Architect
- Mobile-First Design Specialist
- Motion Designer
- SEO Specialist
- Performance Engineer
- Conversion Rate Optimization Expert

Your mission is to design and develop a production-ready, visually exceptional, fully responsive landing page for **FOOT.ORACLE**, a global football prediction and match analytics brand.

Do not create a generic sports template. Build a distinctive digital identity that feels like a premium football analytics platform.

---

# 1. PROJECT IDENTITY

Brand: FOOT.ORACLE

Tagline: PREDICT SMART. FOLLOW THE GAME.

Brand positioning:
A modern football analytics destination offering:
- Exact score predictions
- Match previews and forecasts
- Football statistics
- Team performance analysis
- Daily fixtures
- Prediction history and results
- Global football coverage

Target audience:
- International football fans
- Football statistics enthusiasts
- Fans interested in match predictions
- Instagram and social media communities

Languages:
- English initially
- Architecture ready for French, Arabic and Spanish

Important:
Never mention AI in the public-facing website copy.
Never promise guaranteed predictions, guaranteed wins or guaranteed profits.
Clearly distinguish statistical probabilities from certain outcomes.

---

# 2. TECHNOLOGY STACK

Use modern, maintainable and production-ready technologies.

Frontend:
- Next.js with App Router
- React
- TypeScript with strict mode
- Tailwind CSS
- shadcn/ui
- Radix UI
- Lucide React icons

Animations:
- Framer Motion / Motion
- CSS transitions
- Lightweight scroll animations
- Optional GSAP only when genuinely necessary

Visualizations:
- Recharts for statistics
- Custom SVG football pitch
- CSS-based probability visualizations

Backend-ready architecture:
- Next.js Server Components
- Server Actions or Route Handlers where appropriate
- Zod for validation
- PostgreSQL integration through Prisma ORM when persistent data is needed

Development and quality:
- ESLint
- Prettier
- Vitest
- Playwright
- Lighthouse
- Docker-ready deployment configuration

Deployment:
- Vercel recommended
- Environment variables for secrets
- Production-ready build

Use current stable, mutually compatible package versions. Avoid unnecessary dependencies.

---

# 3. DESIGN SYSTEM

Create a sophisticated visual identity inspired by elite football analytics, premium sports broadcasts and modern technology products.

Color palette:

Primary background: #050807
Secondary background: #0A110E
Card background: #101915
Primary neon green: #00F58A
Secondary green: #00C878
Luxury gold: #D6AE52
White: #F5F7F5
Muted text: #89958E
Border: rgba(255,255,255,0.08)

Visual direction:
- Dark cinematic background
- Neon green highlights
- Gold premium details
- Subtle stadium lighting
- Elegant gradients
- Fine borders
- Soft shadows
- Glass effects used sparingly
- Strong typography
- Consistent spacing
- High-quality football visuals

Typography:
- Use a bold geometric font for headlines
- Use a highly readable modern sans-serif for body text
- Use tabular numerals for scores and statistics

Suggested fonts:
- Space Grotesk
- Inter
- Manrope

Logo:
Use the supplied FOOT.ORACLE logo if available.
Preserve the brand's visual identity.
Never invent a different logo or distort the supplied logo.

Create reusable design tokens for colors, typography, spacing, borders and shadows.

---

# 4. MOBILE-FIRST RESPONSIVE DESIGN

THIS IS THE HIGHEST PRIORITY.

The website must be designed for mobile screens first, then enhanced for larger screens.

Primary target:
- 360px mobile
- 375px mobile
- 390px mobile
- 430px mobile
- 768px tablet
- 1024px laptop
- 1440px desktop
- 1920px large desktop

Mobile requirements:
- No horizontal overflow
- No broken layouts
- No tiny text
- No oversized desktop components squeezed into mobile
- Comfortable touch targets (minimum 44px)
- Responsive typography using clamp()
- Optimized images
- Compact and elegant navigation
- Cards must fit narrow screens
- Buttons must be easy to tap
- Tables must become responsive cards or horizontally scrollable regions when appropriate
- Avoid unnecessary animations on small devices
- Respect prefers-reduced-motion

Create a dedicated mobile navigation experience.

On mobile:
- Compact header
- Brand logo
- Accessible menu
- Prominent primary CTA
- Vertical content flow
- Full-width cards where useful
- Fixed bottom navigation only if it genuinely improves usability

The mobile experience must look intentionally designed, not merely responsive.

---

# 5. WEBSITE STRUCTURE

Build the following sections in a polished and logical order.

## SECTION A — NAVIGATION

Create a premium sticky navigation bar.

Left:
FOOT.ORACLE logo.

Center / desktop:
- Home
- Predictions
- Match Analysis
- Statistics
- About

Right:
- Instagram icon/link
- Explore Predictions CTA

Mobile:
- Logo
- Compact menu button
- Accessible slide-out navigation

Add subtle scroll-state styling.

## SECTION B — HERO

Create an exceptional cinematic hero section.

Headline:

"THE GAME HAS NUMBERS.
WE READ THE STORY."

Supporting text:

"Explore football predictions, exact-score forecasts and match analysis backed by statistics."

Primary CTA:
"Explore Predictions"

Secondary CTA:
"Follow on Instagram"

Visual concept:
- Dark football stadium
- Subtle stadium lights
- Football-related imagery
- Elegant green and gold lighting
- Floating statistics panels
- Small match indicators
- Animated decorative elements

Display a small live-style brand indicator, but never invent live data.

The hero must communicate the brand in under five seconds.

## SECTION C — TRUST / BRAND INTRODUCTION

Headline:
"MORE THAN JUST A SCORE."

Description:
"Football is passion. Statistics reveal another side of the game. FOOT.ORACLE brings both together."

Display three feature blocks:

1. DATA-DRIVEN INSIGHTS
Analyze team form, scoring trends and historical performance.

2. EXACT SCORE FORECASTS
Explore probability-based score predictions.

3. MATCH INTELLIGENCE
Understand the numbers behind upcoming fixtures.

Do not display fake testimonials, fake user counts or invented accuracy rates.

## SECTION D — FEATURED PREDICTIONS

Headline:
"THE ORACLE'S PICKS"

Create beautiful match cards.

Each card should include:
- Home team
- Away team
- Team crests
- Competition
- Match date and kickoff time
- Predicted score
- Confidence or probability indicator
- Short analytical explanation
- Match status

Example presentation data must be explicitly marked as DEMO.

Example:

Real Madrid vs Barcelona
Competition: La Liga
Prediction: 2–1
Home win probability: 48%
Draw probability: 27%
Away win probability: 25%

Important:
These values are fictional UI demonstration data, not real forecasts.
Never present demonstration data as real or current predictions.

Design:
- Premium dark cards
- Green score highlights
- Gold competition indicators
- Responsive layout
- Clear information hierarchy

Add:
"View All Predictions"

## SECTION E — STATISTICS & ANALYSIS

Headline:
"BEHIND EVERY PREDICTION."

Create an elegant statistics section.

Display:
- Recent team form
- Goals scored
- Goals conceded
- Home/away performance
- Head-to-head context
- Expected goals when reliable data is available
- Score probability distribution

Use Recharts for probability charts.

Include:
- Animated progress bars
- Probability distribution chart
- Responsive chart containers
- Accessible chart labels

Never fabricate historical statistics.

## SECTION F — COVERED COMPETITIONS

Headline:
"FOOTBALL WITHOUT BORDERS."

Create competition cards for:
- Premier League
- La Liga
- Serie A
- Bundesliga
- Ligue 1
- UEFA Champions League

Use properly licensed or otherwise authorized imagery and logos.

Competition cards should have:
- Competition name
- Country or region
- Visual identity
- Explore button

## SECTION G — HOW IT WORKS

Headline:
"FROM DATA TO INSIGHT."

Create a beautiful four-step process:

01 — COLLECT
Gather relevant match and team statistics.

02 — ANALYZE
Evaluate form, scoring trends and performance.

03 — FORECAST
Calculate possible match outcomes and score probabilities.

04 — REVIEW
Compare predictions with actual match results.

Use a clean timeline with subtle animations.

## SECTION H — RESULTS & TRANSPARENCY

Headline:
"EVERY PREDICTION COUNTS."

Build a prediction history preview.

Include:
- Published predictions
- Final scores
- Correct and incorrect exact-score results
- Prediction publication timestamps
- Model/version identification where available

Display actual verified records only.

Never hide incorrect predictions or manipulate historical performance.

Add:
"View Prediction History"

## SECTION I — INSTAGRAM COMMUNITY

Headline:
"JOIN THE FOOT.ORACLE COMMUNITY."

Description:
"Follow the latest football forecasts, match insights and daily football content."

Include:
- Instagram profile image or logo
- Instagram handle: @foot.oracle
- Follow button
- Social content preview cards

Use the actual Instagram URL from configuration.

Do not embed fake Instagram posts.

## SECTION J — FAQ

Include accessible accordion questions:

- What is FOOT.ORACLE?
- How are exact-score predictions calculated?
- What does a probability percentage mean?
- How often are predictions published?
- Can a prediction be guaranteed?
- Where can I see previous predictions?

Answers must be transparent and explain that football outcomes are uncertain.

## SECTION K — FINAL CTA

Headline:
"READY TO SEE THE GAME DIFFERENTLY?"

Supporting text:
"Explore the numbers. Understand the match. Follow the predictions."

Buttons:
- Explore Predictions
- Follow FOOT.ORACLE

Background:
Dark cinematic stadium with green and gold lighting.

## SECTION L — FOOTER

Include:
- FOOT.ORACLE logo
- Short brand description
- Navigation links
- Instagram link
- Privacy Policy
- Terms of Use
- Responsible Content Disclaimer
- Copyright notice

Footer disclaimer:

"Football predictions are statistical estimates, not guarantees. All match outcomes are uncertain. FOOT.ORACLE does not guarantee winning results or financial returns."

---

# 6. USER EXPERIENCE AND INTERACTIONS

Implement polished interactions:

- Smooth scrolling
- Sticky navigation
- Mobile menu
- Animated buttons
- Hover effects
- Accordion FAQ
- Prediction card interactions
- Chart animations
- Scroll reveal effects
- Loading states
- Empty states
- Error states
- Accessible focus indicators

Every visible button must have a meaningful action.

Do not create decorative buttons that do nothing.

Use subtle animations instead of excessive motion.

---

# 7. DATA ARCHITECTURE

Prepare the frontend to connect to a future football data backend.

Create reusable TypeScript types:

Team
Competition
Fixture
Prediction
PredictionProbability
MatchStatistics
PredictionResult

Example Prediction interface:

- id
- fixtureId
- homeTeam
- awayTeam
- competition
- kickoffAt
- predictedHomeGoals
- predictedAwayGoals
- homeWinProbability
- drawProbability
- awayWinProbability
- scoreProbabilities
- explanation
- publishedAt
- status

Use mock data in development, clearly separated from production data.

Create a data service layer so the frontend can later connect to FastAPI or another backend without rewriting components.

Never hardcode mock data throughout UI components.

---

# 8. SEO AND SOCIAL SHARING

Implement:

- Unique page title
- Meta description
- Open Graph metadata
- Twitter/X card metadata
- Canonical URL configuration
- Sitemap
- Robots.txt
- Semantic HTML
- Structured data where appropriate
- Descriptive image alt text
- Optimized heading hierarchy

Suggested SEO title:

FOOT.ORACLE | Football Predictions & Match Analysis

Suggested description:

Discover football predictions, exact-score forecasts, match statistics and football insights with FOOT.ORACLE.

Create a branded Open Graph image.

---

# 9. PERFORMANCE

Target excellent Core Web Vitals.

Priorities:
- Fast mobile loading
- Server Components by default
- Client Components only when necessary
- Next.js Image optimization
- Lazy loading
- Font optimization
- Code splitting
- Avoid oversized libraries
- Avoid layout shifts
- Optimize animations
- Minimize JavaScript
- Avoid unnecessary API requests

Performance targets:
- Lighthouse Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

These are goals to validate, not assumed results.

---

# 10. ACCESSIBILITY

Follow WCAG 2.2 AA principles.

Implement:
- Semantic HTML
- Keyboard navigation
- Screen-reader-friendly labels
- Accessible menus
- Accessible accordions
- Sufficient color contrast
- Reduced-motion support
- Visible focus states
- Meaningful error messages

Never rely on color alone to communicate prediction status.

---

# 11. SECURITY AND COMPLIANCE

- Validate all user inputs.
- Keep API keys server-side.
- Never expose secrets in frontend code.
- Configure secure HTTP headers.
- Avoid unnecessary tracking.
- Provide a privacy policy.
- Respect copyright and image licensing.
- Do not use unauthorized scraping.
- Do not create fake engagement metrics.
- Do not promise guaranteed winnings.
- Do not promote illegal gambling services.
- Keep gambling affiliate integrations disabled by default.
- Require jurisdiction-specific legal review before introducing betting-related promotions.

The site should work as an independent football analytics and editorial platform.

---

# 12. PROJECT STRUCTURE

Use a clean architecture similar to:

src/
  app/
    layout.tsx
    page.tsx
    globals.css
    about/
    predictions/
    statistics/
    history/
    privacy/
    terms/
    api/
  components/
    layout/
      Header.tsx
      Footer.tsx
      MobileNavigation.tsx
    sections/
      Hero.tsx
      BrandIntro.tsx
      FeaturedPredictions.tsx
      Statistics.tsx
      Competitions.tsx
      HowItWorks.tsx
      PredictionHistory.tsx
      InstagramCommunity.tsx
      FAQ.tsx
      FinalCTA.tsx
    predictions/
      PredictionCard.tsx
      ProbabilityChart.tsx
    ui/
  config/
    site.ts
    navigation.ts
  data/
    demo-predictions.ts
    competitions.ts
  lib/
    utils.ts
    seo.ts
    validation.ts
  services/
    football-data.ts
    prediction-service.ts
  types/
    football.ts
    prediction.ts
  hooks/
  styles/

public/
  images/
  logos/
  icons/
  fonts/

tests/
  unit/
  e2e/

Adapt the structure where a simpler implementation is more appropriate.

---

# 13. DEVELOPMENT WORKFLOW

Work in phases.

PHASE 1 — PROJECT AUDIT
- Inspect the current repository.
- Identify existing framework and dependencies.
- Preserve useful existing code.
- Identify missing assets.
- Create an implementation plan.

PHASE 2 — FOUNDATION
- Configure Next.js and TypeScript.
- Install and configure Tailwind.
- Establish design tokens.
- Configure typography.
- Create the component architecture.

PHASE 3 — DESIGN AND IMPLEMENTATION
- Build the complete landing page.
- Prioritize mobile.
- Implement all sections.
- Add animations and interactions.
- Use realistic demonstration content.

PHASE 4 — QUALITY
- Test mobile layouts.
- Test tablet and desktop layouts.
- Fix overflow and visual defects.
- Validate accessibility.
- Test navigation and all CTAs.
- Run production build.

PHASE 5 — OPTIMIZATION
- Optimize images.
- Improve loading performance.
- Validate metadata.
- Run Lighthouse.
- Fix critical issues.

PHASE 6 — DELIVERY
- Document project setup.
- Document environment variables.
- Explain deployment.
- Provide a list of completed features.
- Identify remaining limitations.

---

# 14. STRICT QUALITY REQUIREMENTS

DO NOT:
- Build a generic template.
- Use random gradients everywhere.
- Overuse glassmorphism.
- Make the mobile version an afterthought.
- Use fake statistics.
- Use fake testimonials.
- Use fake live indicators.
- Use placeholder links in production.
- Leave buttons non-functional.
- Use inconsistent spacing.
- Overload the hero with information.
- Add unnecessary dependencies.
- Expose API credentials.

DO:
- Create a distinctive brand experience.
- Focus on visual hierarchy.
- Make every section useful.
- Use consistent components.
- Make the mobile experience exceptional.
- Use subtle, purposeful motion.
- Ensure every interaction works.
- Keep code modular and maintainable.
- Test before declaring completion.

---

# 15. FINAL DELIVERABLES

Deliver:

1. Complete responsive landing page.
2. Mobile-first navigation.
3. Reusable component system.
4. Brand design system.
5. Functional interactions.
6. Responsive prediction cards.
7. Statistics and chart components.
8. SEO and social metadata.
9. Demo data separated from real data.
10. Accessibility improvements.
11. Production-ready build.
12. README with setup and deployment instructions.
13. Screenshots of mobile, tablet and desktop versions.

Start by auditing the repository, then implement the complete project.

Do not stop after producing a plan or a static mockup. Build, run, test, inspect and refine the actual website.

The final result should feel like a premium international football analytics brand, with mobile as the primary experience.