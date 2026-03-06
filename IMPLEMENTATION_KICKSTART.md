# Lumina Life Insurance Landing Page - Implementation Kickstart

> **Last Updated:** March 6, 2026  
> **Status:** Ready for Implementation

---

## Project Overview

Frontend-only prototype for a life insurance landing page with a modern, conversion-focused design. The page simulates AI-powered quote generation with interactive pricing calculation and email lead capture.

**Primary Goal:** Capture user email addresses via "Save Quote" form after providing dynamic quote estimates based on coverage selection.

**Scope:** Strictly front-end prototype. No backend logic. All data simulation happens client-side.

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

## Implementation Phases

### Phase 1: Foundation (Est. files: 5)
**Goal:** Set up design system, fonts, and reusable animation utilities.

| Task | File | Notes |
|------|------|-------|
| Update design tokens | `globals.css` | Colors, spacing, carousel styles |
| Add fonts | `layout.tsx` | Inter (body), Space Grotesk (numbers) |
| Create pricing logic | `lib/pricing.ts` | calculateMonthlyPremium function |
| Create content constants | `lib/constants.ts` | All testimonials, FAQ, stories |
| Create animation variants | `lib/animations.ts` | Reusable Framer Motion presets |

---

### Phase 2: Core Components (Est. files: 4)
**Goal:** Build shared components used across multiple sections.

| Task | File | Notes |
|------|------|-------|
| Animated counter | `components/shared/animated-counter.tsx` | Framer Motion useSpring |
| Loading spinner | `components/shared/loading-spinner.tsx` | 2-second AI analysis animation |
| Email capture form | `components/shared/email-capture-form.tsx` | Input + button + success state |
| Scroll visibility hook | `hooks/use-scroll-visibility.ts` | IntersectionObserver for sticky header |

---

### Phase 3: Landing Sections (Est. files: 9)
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

### Phase 4: Assembly & Polish (Est. files: 1)
**Goal:** Compose page, add micro-interactions, verify responsive behavior.

| Task | File | Notes |
|------|------|-------|
| Compose all sections | `app/page.tsx` | Import and arrange all sections |
| Add scroll-to-pricing | `hero-section.tsx` | scrollIntoView after loading |
| Verify mobile stacking | All sections | Grid → 1 column on mobile |
| Sticky header behavior | `sticky-header.tsx` | Fixed on mobile, appears after hero |
| Final animation polish | All components | Stagger reveals, hover states |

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

## Approval Checklist

Before implementation begins, confirm:

- [ ] Design system (colors, typography) approved
- [ ] Component architecture approved
- [ ] User flow (ZIP → Loading → Pricing → Email Capture) approved
- [ ] Content (Leo Chen + 2 stories, testimonials, FAQ) approved
- [ ] Pricing formula ($20 base + $10 per $100k) approved

---

## Next Steps

**Upon approval, implementation will proceed in this order:**

1. **Phase 1:** Foundation (globals.css, layout.tsx, lib utilities)
2. **Phase 2:** Core shared components (animated-counter, loading-spinner, email-capture)
3. **Phase 3:** Landing sections (hero → sticky-header → pricing → content → footer)
4. **Phase 4:** Assembly in page.tsx + responsive testing + animation polish

**Estimated Total Files:** 19 new/modified files

---

*Ready to implement. Awaiting your approval to proceed.*
