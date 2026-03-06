# Lumina Life Insurance Landing Page - Implementation Kickstart

## Project Overview
Frontend-only prototype for a life insurance landing page with a modern, conversion-focused design. The page simulates AI-powered quote generation with interactive pricing calculation and email lead capture.

**Primary Goal:** Capture user email addresses after providing quote estimates based on coverage selection.

---

## Technology Stack

### Core Framework
- **Next.js 16** (App Router)
- **React 19.2**
- **TypeScript**
- **Tailwind CSS** (with semantic design tokens)

### Libraries
- **Framer Motion** (latest) - Animations, count-up tickers, transitions, loading states
- **Lucide React** - Icons throughout
- **SWR** - Optional: Client-side data fetching patterns (not needed for MVP, but available)

### Custom Components
- **CSS Snap Carousel** - Custom testimonials carousel (no external carousel library)
- **Loading State Animation** - 2-second simulated "AI analysis" on ZIP submit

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
```
Base Price: $20
Formula: $20 + ($10 × (coverage_amount / 100000))

Examples:
- $100k coverage: $20 + ($10 × 1) = $30/mo
- $250k coverage: $20 + ($10 × 2.5) = $45/mo
- $500k coverage: $20 + ($10 × 5) = $70/mo
- $1M coverage: $20 + ($10 × 10) = $120/mo
```

### User Flow
1. User lands on hero section
2. Enters ZIP code in hero CTA input
3. Submits → 2-second loading animation (simulated AI analysis)
4. Page scrolls to Dynamic Pricing section automatically
5. Pricing displays with animated count-up (monthly premium, annual savings simulation)
6. User adjusts coverage slider to see price updates in real-time
7. User scrolls through How It Works, Success Stories, Testimonials, FAQ
8. Email Capture section at bottom: "Save Your Quote" email form
9. Optional: Sticky header CTA appears after hero scrolls off-screen as reminder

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

### Phase 1: Foundation & Hero Section
- [ ] Set up Tailwind design tokens in `tailwind.config.ts` and `globals.css`
- [ ] Create base layout with responsive grid
- [ ] Build Hero Section component with ZIP code input field
- [ ] Add Framer Motion setup and test basic animations
- [ ] Create StickyHeader component (visibility controlled by scroll detection)
- [ ] Build Footer component with compliance text

### Phase 2: Pricing & Quote Logic
- [ ] Create `PriceDisplay` component with count-up animation (Framer Motion)
- [ ] Build `PricingCalculator` component (ZIP input + loading state)
- [ ] Implement loading animation (2-second, simulated AI analysis)
- [ ] Create `DynamicPricingDisplay` section with coverage slider
- [ ] Implement scroll-to-pricing on ZIP submit (smooth scroll)
- [ ] Connect slider updates to real-time pricing calculation

### Phase 3: Content Sections
- [ ] Build `HowItWorks` section (bento grid + Lucide icons)
- [ ] Create `SuccessStories` section with Leo Chen persona cards
- [ ] Build claim story cards (3 realistic examples)
- [ ] Create `Testimonials` section with custom CSS snap-carousel
- [ ] Build individual `TestimonialCard` components
- [ ] Add FAQ section with shadcn/ui Accordion

### Phase 4: Lead Capture & Polish
- [ ] Build `EmailCapture` form section
- [ ] Create form validation (email format check)
- [ ] Add success/error states for form submission (UI only, no backend)
- [ ] Implement sticky header scroll detection and show/hide logic
- [ ] Add micro-interactions (hover states, transitions)
- [ ] Responsive refinement: test mobile stacking, fixed header CTA behavior
- [ ] Performance optimization: lazy load images, optimize animations

---

## File Structure

```
app/
├── page.tsx (Main page, orchestrates all sections)
├── layout.tsx (Root layout with metadata, fonts)
└── globals.css (Design tokens, custom styles)

components/
├── sections/
│   ├── HeroSection.tsx
│   ├── PricingCalculator.tsx
│   ├── DynamicPricingDisplay.tsx
│   ├── HowItWorks.tsx
│   ├── SuccessStories.tsx
│   ├── Testimonials.tsx
│   ├── FAQ.tsx
│   └── EmailCapture.tsx
├── ui/ (shadcn/ui components)
│   ├── card.tsx
│   ├── button.tsx
│   ├── input.tsx
│   ├── accordion.tsx
│   └── ... (others as needed)
├── shared/
│   ├── StickyHeader.tsx
│   ├── Footer.tsx
│   ├── PriceDisplay.tsx
│   ├── SectionTitle.tsx
│   ├── TestimonialCard.tsx
│   ├── SuccessStoryCard.tsx
│   └── FormField.tsx
└── animations/
    └── LoadingState.tsx (Reusable loading animation component)

lib/
├── utils.ts (Tailwind cn utility, helpers)
├── constants.ts (Pricing constants, content strings)
└── animations.ts (Framer Motion variants, preset animations)

public/
└── images/ (Placeholder images for people, testimonials)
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

### Success Stories (Leo Chen Persona)
1. **Story 1:** Leo Chen, $500k coverage → Claim approved within 48 hours
2. **Story 2:** Family scenario → Quick payout enabled college fund
3. **Story 3:** Business owner → Protected family during unexpected illness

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
- Hero section: Stack input + button vertically on mobile
- Bento grid: 2 columns on tablet, 1 on mobile
- Testimonials carousel: Full-width cards on mobile
- Sticky header: Fixed at top on mobile with simplified UI
- Email capture form: Full-width input on mobile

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

## Next Steps

1. Review this plan for any adjustments
2. Approve component structure and file organization
3. Begin Phase 1: Foundation & Hero Section
4. Iterate through remaining phases with user feedback
