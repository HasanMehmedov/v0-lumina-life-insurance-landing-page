// Lumina Life Insurance - Content Constants

export const SITE_CONFIG = {
  name: "Lumina",
  tagline: "Life Insurance, Illuminated",
  reinsurer: "Global Re",
} as const;

// Hero Section
export const HERO_CONTENT = {
  headline: "Life Insurance That Works As Fast As You Do",
  subheadline: "AI-powered coverage analysis. Instant quotes. Claims paid in under 48 hours.",
  ctaText: "Get My Quote",
  loadingText: "AI analyzing your area...",
  zipPlaceholder: "Enter ZIP code",
} as const;

// Trust Indicators
export const TRUST_STATS = [
  { value: "98%", label: "Claims Approved" },
  { value: "48hr", label: "Average Payout" },
  { value: "500K+", label: "Families Protected" },
  { value: "A+", label: "Rating" },
] as const;

// Partner/Trust Logos
export const TRUST_PARTNERS = [
  "Forbes",
  "TechCrunch", 
  "Bloomberg",
  "Wall Street Journal",
  "CNBC",
  "Business Insider",
] as const;

// How It Works Steps
export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "Enter Your ZIP",
    description: "Our AI instantly analyzes health data trends in your area to provide accurate rates.",
    icon: "MapPin",
  },
  {
    step: 2,
    title: "Choose Coverage",
    description: "Select the coverage amount that fits your family's needs. From $100K to $1M.",
    icon: "Shield",
  },
  {
    step: 3,
    title: "Get Protected",
    description: "Finalize your policy in minutes. Coverage begins immediately upon approval.",
    icon: "CheckCircle",
  },
] as const;

// Success Stories
export const SUCCESS_STORIES = [
  {
    id: 1,
    name: "Leo Chen",
    coverage: 500000,
    quote: "When my father passed unexpectedly, I was overwhelmed. Lumina's AI had already verified everything during signup.",
    outcome: "Claim approved in 18 hours. Family received full payout within 3 business days.",
  },
  {
    id: 2,
    name: "Maria Santos",
    coverage: 250000,
    quote: "After my diagnosis, my only thought was my children's future. The last thing I needed was insurance paperwork.",
    outcome: "Claim processed in 24 hours. Funds secured her kids' college education.",
  },
  {
    id: 3,
    name: "James & Priya Okonkwo",
    coverage: 750000,
    quote: "As small business owners, we needed coverage that understood our situation. Traditional insurers made it complicated.",
    outcome: "Family business protected. Payout helped transition ownership smoothly.",
  },
] as const;

// Testimonials
export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Mother of 3",
    quote: "I never thought getting life insurance could be this simple. Five minutes and I had peace of mind for my entire family.",
    rating: 5,
  },
  {
    id: 2,
    name: "David Park",
    role: "Small Business Owner",
    quote: "The AI quote was spot on. No hidden fees, no surprises. Just straightforward coverage at a price I could actually afford.",
    rating: 5,
  },
  {
    id: 3,
    name: "Amanda Rodriguez",
    role: "Healthcare Worker",
    quote: "After seeing how my patients struggle with insurance claims, I was skeptical. Lumina proved me wrong. They actually care.",
    rating: 5,
  },
  {
    id: 4,
    name: "Michael Thompson",
    role: "Remote Worker",
    quote: "Did the whole thing from my couch while watching TV. Got my policy the same day. This is how insurance should work.",
    rating: 5,
  },
  {
    id: 5,
    name: "Jennifer Wu",
    role: "Financial Advisor",
    quote: "I recommend Lumina to all my clients now. The transparency and speed are unmatched in the industry.",
    rating: 5,
  },
] as const;

// FAQ Items
export const FAQ_ITEMS = [
  {
    question: "How does Lumina's AI-powered analysis work?",
    answer: "Our AI analyzes anonymized public health data, demographic trends, and actuarial models specific to your area. This allows us to provide accurate, personalized quotes in seconds without lengthy questionnaires or medical exams for most applicants.",
  },
  {
    question: "How fast can I get coverage?",
    answer: "Most applicants receive approval within minutes. Once approved, your coverage begins immediately. You'll receive your policy documents via email within 24 hours.",
  },
  {
    question: "What happens when I need to file a claim?",
    answer: "Our streamlined claims process is designed for speed and compassion. Most claims are reviewed and approved within 48 hours. Funds are typically disbursed within 3-5 business days of approval.",
  },
  {
    question: "Can I adjust my coverage later?",
    answer: "Absolutely. You can increase or decrease your coverage amount at any time through your online dashboard. Changes take effect immediately, and your premium adjusts accordingly.",
  },
  {
    question: "Is there a medical exam required?",
    answer: "For coverage up to $500,000, most healthy applicants ages 18-50 qualify without a medical exam. Higher coverage amounts or certain health conditions may require additional verification.",
  },
  {
    question: "Who underwrites Lumina policies?",
    answer: "All Lumina policies are backed by Global Re, one of the world's leading reinsurance companies with over 100 years of financial stability and an A+ rating from major rating agencies.",
  },
] as const;

// Footer Links
export const FOOTER_LINKS = {
  company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Blog", href: "#" },
  ],
  resources: [
    { label: "Help Center", href: "#" },
    { label: "Coverage Calculator", href: "#" },
    { label: "Claim Status", href: "#" },
    { label: "Policy Dashboard", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Licenses", href: "#" },
    { label: "Disclosures", href: "#" },
  ],
} as const;

// Support Concierge Options
export const SUPPORT_CONCIERGE = {
  chat: {
    label: "Chat Now",
    description: "Instant answers, real support specialists",
    icon: "MessageCircle",
  },
  call: {
    label: "Schedule a Call",
    description: "Complex questions? Our experts are ready",
    icon: "Phone",
  },
  help: {
    label: "Self-Service Help Center",
    description: "Browse FAQs, guides, and resources",
    icon: "HelpCircle",
  },
} as const;

// Why Lumina - Value Reinforcement
export const WHY_LUMINA_REASONS = [
  {
    icon: "Shield",
    title: "A+ Financial Rating",
    description: "Backed by Global Re with 100+ years of stability",
  },
  {
    icon: "Lock",
    title: "AES-256 Data Security",
    description: "Bank-level encryption for all your information",
  },
  {
    icon: "Headphones",
    title: "24/7 Premium Support",
    description: "Real humans available around the clock",
  },
  {
    icon: "Zap",
    title: "Claims Verified in Hours",
    description: "Not days or weeks—hours",
  },
  {
    icon: "Heart",
    title: "No Medical Exam Required",
    description: "For most coverage up to $500K",
  },
] as const;

export const PLAN_COMPARISON = [
  {
    feature: "Quote Speed",
    lumina: "Instant (under 60 seconds)",
    legacy: "Days to weeks",
  },
  {
    feature: "Claims Processing",
    lumina: "Under 48 hours",
    legacy: "5-7 business days",
  },
  {
    feature: "Digital Experience",
    lumina: "100% online, mobile-friendly",
    legacy: "Paper forms, in-person meetings",
  },
  {
    feature: "Price Transparency",
    lumina: "Real-time, no hidden fees",
    legacy: "Requires agent consultation",
  },
  {
    feature: "AI-Powered Analysis",
    lumina: "Personalized risk assessment",
    legacy: "Generic underwriting",
  },
] as const;

// Final CTA Section
export const FINAL_CTA = {
  headline: "Ready to protect your family's future?",
  subheadline: "Join 500k+ families already covered by Lumina.",
  ctaText: "Get Started Today",
} as const;

export const COMPLIANCE_TEXT = `Lumina Insurance Services is a licensed insurance agency. All policies are underwritten by Global Re and affiliated carriers. Coverage availability and pricing vary by state. This is a solicitation for insurance. © ${new Date().getFullYear()} Lumina Insurance Services. All rights reserved.`;
