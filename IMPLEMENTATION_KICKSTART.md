# Lumina Life Insurance Landing Page - Implementation Kickstart

> **Last Updated:** March 9, 2026  
> **Status:** Phase 1 Complete - Ready for Refinements

---

## Project Overview

Frontend-only prototype for a life insurance landing page with premium progressive disclosure UX. The page simulates AI-powered quote generation with interactive pricing, dynamic content reveal, and email lead capture.

**Primary Goal:** Capture user email addresses via "Save Quote" form after providing dynamic quote estimates based on coverage selection, with progressive disclosure revealing content sections only after ZIP submission.

**Scope:** Strictly front-end prototype. No backend logic. All data simulation and state management happens client-side with Framer Motion transitions.

---

## Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | Next.js 16 (App Router) | Core framework |
| UI | React 19.2 + TypeScript | Component architecture |
| Styling | Tailwind CSS | Utility-first styling with semantic tokens |
| Animation | Framer Motion (latest) | Count-up tickers, transitions, loading states |
| Icons | Lucide React | Consistent iconography |
| Components | shadcn/ui | Base UI components |

### Custom Implementations (No External Libraries)
- **CSS Snap Carousel** - Testimonials carousel using native scroll-snap
- **Animated Counter** - Framer Motion-based number ticker
- **Loading State** - 2-second simulated "AI analysis" animation

---

## Component Architecture

### Page Structure
```
app/page.tsx (Main entry point)
├── HeroSection
├── PricingCalculator (with ZIP input, loading state, dynamic pricing display)
├── DynamicPricingDisplay (animated count-up tickers, coverage breakdown)
├── HowItWorks (Bento grid, icons from Lucide)
├── SuccessStories (Leo Chen persona story cards)
├── Testimonials (Custom CSS snap-carousel)
├── FAQ (Accordion, hidden behind expansion)
├── EmailCapture (Lead capture form)
├── StickyHeader (Appears after hero scrolls off-screen)
└── Footer (Links, compliance text with 'Global Re' reinsurer)
```

### Reusable Component Library
- `PriceDisplay` - Animated number ticker component (uses Framer Motion)
- `Card` - Standard card wrapper (shadcn/ui)
- `Button` - CTA buttons with variants (shadcn/ui)
- `Input` - ZIP code input field (shadcn/ui)
- `SectionTitle` - Consistent heading styling
- `TestimonialCard` - Individual testimonial (for carousel)
- `SuccessStoryCard` - Claim story card component
- `FormField` - Email capture form field wrapper

---

## Data Flow & State Management

### State (Client-side, no state library)
1. **ZIP Code Input** → Stored in component state
2. **Coverage Amount** → Slider state (updates pricing in real-time)
3. **Loading State** → Controlled by Framer Motion (2-second duration)
4. **Quote Generated** → Triggers scroll to Dynamic Pricing section
5. **Email Capture** → Simple form input before submit

### Pricing Calculation Logic

```typescript
// lib/pricing.ts
export const PRICING_CONFIG = {
  BASE_PRICE: 20,        // $20 base monthly premium
  PER_100K: 10,          // $10 per $100k of coverage
  MIN_COVERAGE: 100000,  // $100k minimum
  MAX_COVERAGE: 1000000, // $1M maximum
  STEP: 100000,          // $100k increments
};

export const calculateMonthlyPremium = (coverage: number): number => {
  const units = coverage / 100000;
  return PRICING_CONFIG.BASE_PRICE + (units * PRICING_CONFIG.PER_100K);
};
```

**Pricing Examples:**
| Coverage | Calculation | Monthly Premium |
|----------|-------------|-----------------|
| $100k | $20 + ($10 × 1) | **$30/mo** |
| $250k | $20 + ($10 × 2.5) | **$45/mo** |
| $500k | $20 + ($10 × 5) | **$70/mo** |
| $750k | $20 + ($10 × 7.5) | **$95/mo** |
| $1M | $20 + ($10 × 10) | **$120/mo** |

### User Flow

```
┌─────────────────────────────────────────────────────────────────┐
│  1. HERO SECTION                                                │
│     └─► User enters ZIP code                                    │
│         └─► Clicks "Get My Quote"                               │
├─────────────────────────────────────────────────────────────────┤
│  2. LOADING STATE (2 seconds)                                   │
│     └─► Framer Motion loading animation                         │
│     └─► Text: "AI analyzing your area..."                       │
├─────────────────────────────────────────────────────────────────┤
│  3. AUTO-SCROLL TO PRICING SECTION                              │
│     └─► Smooth scroll triggered after loading completes         │
│     └─► Pricing section becomes visible                         │
├─────────────────────────────────────────────────────────────────┤
│  4. DYNAMIC PRICING DISPLAY                                     │
│     └─► Animated count-up shows initial quote ($30/mo default)  │
│     └─► Coverage slider: $100k - $1M                            │
│     └─► Price updates in real-time as slider moves              │
├─────────────────────────────────────────────────────────────────┤
│  5. CONTENT SECTIONS (scrolling continues)                      │
│     └─► How It Works (Bento Grid)                               │
│     └─► Success Stories (Leo Chen + 2 others)                   │
│     └─► Testimonials (CSS Snap Carousel)                        │
│     └─► FAQ (Accordion)                                         │
├─────────────────────────────────────────────────────────────────┤
│  6. EMAIL CAPTURE ("Save Your Quote")                           │
│     └─► Email input + Submit button                             │
│     └─► Success state: "Quote saved! Check your inbox."         │
├─────────────────────────────────────────────────────────────────┤
│  STICKY HEADER (appears when hero scrolls off-screen)           │
│     └─► Logo + "Get Started" CTA button                         │
│     └─► Fixed position on mobile                                │
└─────────────────────────────────────────────────────────────────┘
```

---

## Design Specifications

### Color Palette (3-5 colors)
- **Primary Brand:** Slate-700 (deep professional blue-gray)
- **Accent:** Emerald-500 (trust, growth)
- **Neutral 1:** White (backgrounds)
- **Neutral 2:** Slate-100 (subtle backgrounds)
- **Neutral 3:** Slate-900 (text, dark)

### Typography
- **Headings:** Font-sans (default Geist or similar), weights: 600, 700
- **Body:** Font-sans (default Geist or similar), weight: 400, line-height: 1.6
- **Monospace:** Font-mono for pricing displays (optional)

### Layout Method
- **Primary:** Flexbox for hero, CTA sections, form layouts
- **Secondary:** CSS Grid for bento grid (How It Works), testimonials snap-scroll
- **Responsive:** Mobile-first, stacks to 1 column below `md` breakpoint

### Spacing & Borders
- Use Tailwind spacing scale (`p-4`, `gap-6`, etc.)
- Border radius: `rounded-lg` for cards, `rounded-full` for pills/badges
- Borders: Slate-200 for subtle dividers

---

## Phase 1 Refinements (User Feedback)

### 1. Progressive Disclosure Logic
**Initial State:** Only show Sticky Header, Hero Section, and Trust Marquee on page load.
- Pricing Section, How It Works, Success Wall, FAQ remain hidden (opacity-0, not rendered as interactive)

**Trigger:** On ZIP submission
- Trigger 2-second loading animation
- After loading completes, reveal remaining sections with Framer Motion `slideUp` animation
- Auto-scroll user to Pricing Section

**Get Started Button Behavior:**
- Hidden on initial page load
- Appears in Sticky Header after first ZIP submission
- Clicking it scrolls user back to Pricing Section

### 2. Hero Section Enhancements
- Increase main headline font size by 15% (scale from current `text-5xl` to `text-6xl`)
- Reduce vertical gap between headline and subheadline (from `gap-6` to `gap-4`)
- Widen ZIP input field (increase width by ~20%)
- Add glow effect to "Get My Quote" button (shadow-lg + shadow-accent)

### 3. How It Works Section
- Add subtle dashed line connecting the three step cards (vertical connector with `border-dashed border-border`)
- Add hover state: card lifts up (`translate-y-1` → `-translate-y-2`) with soft shadow (`shadow-lg`)

### 4. Success Wall (Merged Section)
**Replace separate "Success Stories" and "Testimonials" with unified "Success Wall"**

New structure:
- Hero-size image/avatar placeholder for each story
- Story title (e.g., "Leo Chen's Story")
- Coverage amount badge (e.g., "$500k")
- **NEW: "Verified Claim" badge** with completion date (e.g., ✓ Verified • Claimed Mar 2024)
- Story narrative (2-3 sentences)
- Outcome highlight with checkmark
- Remove star ratings entirely

Layout: 3-column grid on desktop, 1 column on mobile (existing responsive behavior)

### 5. Final CTA Section
New section between FAQ and Footer:
- Deep navy background (`bg-primary`)
- Centered content
- Headline: "Ready to protect your family's future?"
- Subheadline: "Join 500k+ families today."
- "Get Started" button (same as hero CTA)
- Framed as premium emotional call-to-action

### 6. Footer Refinement
**Replace "Contact" link with "Support Concierge" section:**
- Three distinct paths:
  1. "Chat Now" button with green live dot (animated pulse)
  2. "Schedule a Call" link for complex policy questions
  3. "Self-Service Help Center" link

Style as premium service, not generic support desk.

### 7. Pricing Section UI Fixes
- Replace "Based on ZIP code —" placeholder with actual ZIP variable entered (e.g., "Based on ZIP code 94110")
- Add **"Quote expires in 24 hours"** countdown timer near the $30/mo price (styled urgency badge)
- Timer counts down in real-time using Framer Motion

### 8. Why Lumina? Value Reinforcement Block
**New section immediately below the Pricing Slider** (within the Pricing Section, before email capture)

**Layout:** 2-column grid on desktop, 1 column on mobile

**Left Column - "Hard Reasons to Buy" Checklist (5 items with icons)**
1. ✓ A+ Financial Rating (Lucide: Shield)
2. ✓ AES-256 Data Security (Lucide: Lock)
3. ✓ 24/7 Premium Support (Lucide: Headphones)
4. ✓ Claims Verified in Hours (Lucide: Zap)
5. ✓ No Medical Exam Required (Lucide: Heart)

Each item: checkbox icon + bold text + light supporting detail

**Right Column - "Plan Comparison" Table**
Responsive table comparing Lumina vs "Legacy Insurers":
- Rows: Speed, Digital Experience, Support Quality, Transparency, AI-Powered
- Lumina column: green checkmarks + specific benefits (e.g., "Claims verified in 2 hours")
- Legacy column: generic or slower features (e.g., "5-7 business days")
- Use `text-success` for Lumina benefits, `text-muted-foreground` for Legacy

**Design:**
- Clean white background, no borders between rows (spacious feel)
- Left column uses `text-balance` for headlines
- Table uses monospace font for exact timing/metrics
- Subtle shadow on container (`shadow-sm`) to distinguish from surrounding sections
- Spacing: `gap-8` between columns, `gap-4` within each section

**CTA Note:**
- No external links or "Learn More" buttons
- All information self-contained
- Drives conversion focus: use pricing section email capture below as singular CTA

---

## Updated Implementation Phases

### Phase 1: Foundation ✅ COMPLETE
**Goal:** Set up design system, fonts, and reusable animation utilities.

| Task | File | Notes |
|------|------|-------|
| Update design tokens | `globals.css` | Colors, spacing, carousel styles |
| Add fonts | `layout.tsx` | Inter (body), Space Grotesk (numbers) |
| Create pricing logic | `lib/pricing.ts` | calculateMonthlyPremium function |
| Create content constants | `lib/constants.ts` | All testimonials, FAQ, stories |
| Create animation variants | `lib/animations.ts` | Reusable Framer Motion presets |

---

### Phase 2: Core Components ✅ COMPLETE
**Goal:** Build shared components used across multiple sections.

| Task | File | Notes |
|------|------|-------|
| Animated counter | `components/shared/animated-counter.tsx` | Framer Motion useSpring |
| Loading spinner | `components/shared/loading-spinner.tsx` | 2-second AI analysis animation |
| Email capture form | `components/shared/email-capture-form.tsx` | Input + button + success state |
| Scroll visibility hook | `hooks/use-scroll-visibility.ts` | IntersectionObserver for sticky header |

---

### Phase 3: Landing Sections ✅ COMPLETE
**Goal:** Build all page sections as modular components.

| Order | File | Dependencies |
|-------|------|--------------|
| 1 | `hero-section.tsx` | loading-spinner |
| 2 | `sticky-header.tsx` | use-scroll-visibility |
| 3 | `pricing-section.tsx` | animated-counter, email-capture-form, shadcn/slider |
| 4 | `trust-marquee.tsx` | None (CSS animation) |
| 5 | `how-it-works.tsx` | Lucide icons |
| 6 | `success-stories.tsx` | constants.ts |
| 7 | `testimonials-carousel.tsx` | constants.ts, CSS snap-scroll |
| 8 | `faq-section.tsx` | shadcn/accordion, constants.ts |
| 9 | `footer.tsx` | None |

---

### Phase 4: Assembly & Polish ✅ COMPLETE

### Phase 5: Refinements & Progressive Disclosure (Est. files: 9)
**Goal:** Implement progressive disclosure, enhance visuals, merge sections, add value reinforcement.

| Priority | Task | Files | Scope |
|----------|------|-------|-------|
| **CRITICAL** | Progressive Disclosure State | `app/page.tsx`, `hero-section.tsx` | Hide/show content sections based on ZIP submission |
| **CRITICAL** | Get Started Button Logic | `sticky-header.tsx` | Hide initially, appear after ZIP submit, scroll behavior |
| **HIGH** | Success Wall (Merge + Refactor) | `success-stories.tsx` | Merge testimonials + stories, add Verified Claim badges with dates |
| **HIGH** | Final CTA Section | `landing/final-cta.tsx` (NEW) | "Ready to protect..." section above footer |
| **HIGH** | Support Concierge Footer | `landing/footer.tsx` | Replace Contact with 3-path Support Concierge |
| **HIGH** | Why Lumina? Value Block | `landing/why-lumina.tsx` (NEW) | 2-column checklist + comparison table below pricing slider |
| **MEDIUM** | Hero Section Visuals | `hero-section.tsx` | Increase headline 15%, tighten spacing, widen ZIP input, add button glow |
| **MEDIUM** | How It Works Enhancement | `how-it-works.tsx` | Add dashed connector line, hover lift + shadow states |
| **MEDIUM** | Pricing UI & Layout | `pricing-section.tsx` | Show ZIP code, add countdown timer, integrate Why Lumina block |

---

## File Structure

```
app/
├── page.tsx                      # Main page - composes all sections
├── layout.tsx                    # Root layout (fonts: Inter, Space Grotesk)
└── globals.css                   # Design tokens, custom carousel styles

components/
├── landing/                      # Page-specific section components
│   ├── hero-section.tsx          # Hero with ZIP input + CTA
│   ├── sticky-header.tsx         # Scroll-triggered header
│   ├── trust-marquee.tsx         # Partner logos infinite scroll
│   ├── how-it-works.tsx          # 3-step bento grid
│   ├── pricing-section.tsx       # Dynamic pricing + slider + email capture
│   ├── success-stories.tsx       # 3 claim story cards
│   ├── testimonials-carousel.tsx # CSS snap-scroll carousel
│   ├── faq-section.tsx           # Accordion FAQ
│   └── footer.tsx                # Links + Global Re compliance
│
├── shared/                       # Reusable across sections
│   ├── animated-counter.tsx      # Framer Motion count-up ticker
│   ├── loading-spinner.tsx       # 2-second AI analysis animation
│   ├── section-wrapper.tsx       # Consistent section padding/spacing
│   └── email-capture-form.tsx    # Reusable email input + submit
│
└── ui/                           # shadcn/ui (pre-installed)
    ├── button.tsx
    ├── card.tsx
    ├── input.tsx
    ├── slider.tsx
    ├── accordion.tsx
    └── ...

lib/
├── utils.ts                      # cn() utility (pre-installed)
├── pricing.ts                    # Pricing calculation logic
├── constants.ts                  # All content strings, testimonials, FAQ items
└── animations.ts                 # Framer Motion variants (fadeIn, slideUp, etc.)

hooks/
└── use-scroll-visibility.ts      # Custom hook for sticky header visibility
```

### Component Dependency Graph

```
page.tsx
├── sticky-header.tsx
│   └── use-scroll-visibility.ts
├── hero-section.tsx
│   └── loading-spinner.tsx
├── trust-marquee.tsx
├── pricing-section.tsx
│   ├── animated-counter.tsx
│   ├── slider (shadcn)
│   └── email-capture-form.tsx
├── how-it-works.tsx
├── success-stories.tsx
├── testimonials-carousel.tsx
├── faq-section.tsx
│   └── accordion (shadcn)
└── footer.tsx
```

---

## Key Implementation Details

### Framer Motion Usage
- **Count-up Tickers:** Use `useMotionValue()` and `useTransform()` for smooth number animations
- **Loading Animation:** Spinning loader or pulsing effect (2-second duration)
- **Scroll Transitions:** Fade-in, slide-up on page scroll
- **Section Reveals:** Stagger animations for card lists

### Custom CSS Snap Carousel (Testimonials)
```css
/* Snap container using CSS Grid and scroll-snap */
.carousel {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(100%, 1fr);
  scroll-snap-type: x mandatory;
  overflow-x: auto;
  gap: 1rem;
}

.carousel-item {
  scroll-snap-align: start;
}
```
- No external carousel library; use native CSS scroll-snap
- Optional: Add scrollbar styling for better UX

### Scroll Detection (StickyHeader)
- Use `useEffect()` with scroll listener
- Show sticky header when hero section is off-screen
- Debounce scroll events for performance

### Email Capture Form
- Simple text input + button
- Basic email validation (regex or HTML5 validation)
- Success state: Show "Thanks for saving your quote!" message
- Optional: Store in localStorage as placeholder (not sent anywhere)

### Placeholder Images
- Use Lucide icons for testimonial avatars initially
- Consider generating avatars with names (e.g., `https://api.dicebear.com/7.x/avataaars/svg?seed=leo-chen`)

---

## Content Specifications

### Hero Section
- **Headline:** "Get Your Quote in Seconds"
- **Subheading:** "Enter your ZIP code to see personalized rates"
- **CTA Input:** "Enter ZIP Code" placeholder

### Pricing Display
- **Base text:** "Your Estimated Monthly Premium"
- **Annual savings simulation:** "Save ~$X/year vs. traditional policies"

### Success Stories (3 Claim Stories)

| # | Name | Coverage | Story | Outcome |
|---|------|----------|-------|---------|
| 1 | **Leo Chen** | $500,000 | "When my father passed unexpectedly, I was overwhelmed. Lumina's AI had already verified everything during signup." | Claim approved in 18 hours. Family received full payout within 3 business days. |
| 2 | **Maria Santos** | $250,000 | "After my diagnosis, my only thought was my children's future. The last thing I needed was insurance paperwork." | Claim processed in 24 hours. Funds secured her kids' college education. |
| 3 | **James & Priya Okonkwo** | $750,000 | "As small business owners, we needed coverage that understood our situation. Traditional insurers made it complicated." | Family business protected. Payout helped transition ownership smoothly. |

**Card Design:**
- Placeholder avatar (Lucide User icon or DiceBear avatar)
- Name + coverage amount badge
- Quote text (2-3 sentences)
- Outcome highlight with checkmark icon

### Testimonials (3 examples, custom quotes)
- Realistic praise for quick quotes, easy process, peace of mind
- Include names, ages, locations

### FAQ Items (6-8 common questions)
- Coverage amounts explained
- Claims process
- Underwriting timeline
- Premium changes

### Compliance Footer
- "Global Re" as reinsurer name
- Standard insurance disclaimer text
- Links: Terms, Privacy, Contact

---

## Technical Considerations

### Performance
- Use `React.memo()` for cards and static components to prevent unnecessary re-renders
- Lazy load FAQ accordion content if needed
- Optimize Framer Motion animations: use GPU-accelerated properties (transform, opacity)
- No images initially = fast load time

### Accessibility
- Semantic HTML: Use `<main>`, `<section>`, `<header>`, `<footer>` tags
- ARIA labels for form inputs and buttons
- Keyboard navigation support for carousel (optional phase 2)
- Color contrast: Ensure WCAG AA compliance (test with tools)

### Mobile Responsiveness

| Breakpoint | Behavior |
|------------|----------|
| **Mobile** (`<640px`) | Single column layout. Grid stacks to 1 column. Sticky header fixed at top. Full-width cards. |
| **Tablet** (`640-1024px`) | 2-column grids. Carousel shows partial next card. |
| **Desktop** (`>1024px`) | Full layout as designed. 3-4 column grids where applicable. |

**Specific Behaviors:**
- Hero section: ZIP input + button stack vertically on mobile
- Bento grid: 2 columns on tablet, 1 on mobile
- Testimonials carousel: Full-width snap cards on mobile
- Sticky header: Fixed position on mobile, contains logo + "Get Started" button
- Email capture form: Full-width input on mobile
- Pricing slider: Touch-friendly, larger hit area on mobile

### Future Scalability
- Component-based architecture allows easy feature additions
- Placeholder for state management (Redux/Zustand) if needed later
- API integration point: Replace loading state with actual backend call
- Database integration ready: Replace email form with actual submission

---

## Known Limitations (MVP)

1. **No Backend:** Quote generation is simulated; email is not actually sent
2. **No Persistence:** Quote data not stored; page refresh loses state
3. **No Authentication:** No user accounts or personalized data
4. **Static Content:** All testimonials and stories are hardcoded
5. **ZIP Code Validation:** Minimal validation (any input accepted)

---

## Success Criteria

- [ ] Page loads in under 2 seconds
- [ ] Smooth animations with no jank or stuttering
- [ ] ZIP input → 2-second load → auto-scroll to pricing section
- [ ] Pricing updates in real-time as slider adjusts
- [ ] Sticky header appears/disappears correctly
- [ ] Mobile layout stacks properly
- [ ] All Lucide icons render correctly
- [ ] Testimonial carousel scrolls smoothly with CSS snap
- [ ] Email capture form accepts input and shows success state
- [ ] No console errors or warnings

---

## Phase 5 Refinement Checklist

Before implementing refinements, confirm:

- [ ] Progressive disclosure UX (hidden initially, revealed after ZIP) approved
- [ ] Hero section visual enhancements (larger headline, narrower gap, glow effect) approved
- [ ] How It Works connector line and hover states approved
- [ ] Success Wall merger (unified stories + testimonials) and Verified Claim badge approved
- [ ] Final CTA section copy and placement approved
- [ ] Support Concierge footer redesign approved
- [ ] Pricing section ZIP display and countdown timer approved
- [ ] Get Started button show/hide logic approved
- [ ] Why Lumina? block (hard reasons checklist + comparison table) approved and placement below pricing slider confirmed

---

## Next Steps

**Phase 5 implementation will proceed in this order:**

1. **State Management** - Add page-level state for ZIP submission and content visibility
2. **Hero Refinements** - Visual enhancements + Get Started button logic
3. **Success Wall** - Merge sections, add Verified Claim badges, restructure layout
4. **How It Works** - Add connector line and hover states
5. **Why Lumina? Block** - Build new value reinforcement section with checklist + comparison table
6. **Pricing Section** - Integrate Why Lumina block, add ZIP display variable + countdown timer
7. **Final CTA** - Build new section
8. **Footer** - Redesign Support Concierge
9. **Progressive Disclosure** - Wire up content reveal animation in page.tsx

**Estimated Total Modifications:** 9 files

---

*Phase 1-4 complete. Ready for Phase 5 refinements upon your approval.*
