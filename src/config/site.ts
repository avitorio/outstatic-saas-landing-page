/**
 * Site settings: product name, copy, links, colors and pricing.
 *
 * Everything below is placeholder content for a fictional product, "Acme Pulse".
 * Replace it with your own. Features, changelog entries, FAQs and blog posts are not
 * here: they are Markdown files in outstatic/content/, editable in Outstatic.
 */

export type Link = { label: string; href: string }

export const site = {
  name: 'Acme Pulse',
  tagline: 'Team analytics that keep everyone in the loop',
  description:
    'Acme Pulse turns the tools your team already uses into one calm weekly view: live dashboards, shared goals and a digest that writes itself.',
  // Placeholder production URL. Set SITE_URL instead of editing this (see src/lib/site-url.ts).
  url: 'https://example.com',
  locale: 'en-US',
  language: 'en',

  // Brand color for buttons, links and accents, in light and dark mode.
  // Keep enough contrast: white text sits on `light`, near-black text on `dark`.
  // The favicon, logo PNG and social image in public/ are separate files to edit.
  brandColor: {
    light: '#4f46e5',
    dark: '#a5b4fc',
  },

  // Default social card for pages without their own image (1200×630).
  ogImage: {
    src: '/images/og-default.png',
    width: 1200,
    height: 630,
    alt: 'Acme Pulse: team analytics that keep everyone in the loop',
  },

  // Calls to action. The app URLs are placeholders for your sign-up and sign-in pages.
  cta: {
    primary: { label: 'Start free trial', href: 'https://app.example.com/signup' },
    secondary: { label: 'See how it works', href: '/#how-it-works' },
    signIn: { label: 'Sign in', href: 'https://app.example.com/login' },
    sales: { label: 'Talk to sales', href: 'mailto:sales@example.com' },
  },

  nav: [
    { label: 'Features', href: '/features/' },
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Changelog', href: '/changelog/' },
    { label: 'Blog', href: '/blog/' },
  ] satisfies Link[],

  footer: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/features/' },
        { label: 'Pricing', href: '/pricing/' },
        { label: 'Changelog', href: '/changelog/' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Blog', href: '/blog/' },
        { label: 'FAQ', href: '/#faq' },
        { label: 'Contact', href: 'mailto:hello@example.com' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '/privacy/' },
        { label: 'Terms', href: '/terms/' },
      ],
    },
  ] satisfies { title: string; links: Link[] }[],

  // Placeholder profiles: replace the URLs, or remove the entries you don't need.
  social: [
    { label: 'GitHub', href: 'https://github.com/your-org' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/your-company' },
  ] satisfies Link[],
}

/** Copy for the home page sections that don't come from Outstatic collections. */
export const home = {
  hero: {
    title: 'See how work really flows across your team',
    subtitle:
      'Acme Pulse connects to the tools your team already uses and turns the noise into one calm weekly view: live dashboards, shared goals and a digest that writes itself.',
    note: '14-day free trial on every plan. Set up in an afternoon.',
  },
  features: {
    eyebrow: 'Features',
    title: 'Everything your team needs to stay aligned',
    subtitle: 'Six building blocks that replace the status meeting, the spreadsheet and the weekly scramble for numbers.',
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Up and running before your next stand-up',
    items: [
      {
        title: 'Connect your tools',
        text: 'Link your issue tracker, calendar and chat in a few clicks. Acme Pulse only reads what it needs.',
      },
      {
        title: 'Pick what matters',
        text: 'Start from a sensible default dashboard, then add the goals and metrics your team actually talks about.',
      },
      {
        title: 'Share the weekly view',
        text: 'Every Monday, everyone gets the same short digest. Fewer status meetings, more time to build.',
      },
    ],
  },
  // Placeholder quotes from fictional people. Replace them with real quotes (with
  // permission), or set this to an empty array to hide the section.
  testimonials: [
    {
      quote: 'Our Monday meeting went from forty-five minutes of reading numbers aloud to ten minutes of actual decisions.',
      name: 'Jordan Ellis',
      role: 'Engineering Manager, Example Co.',
    },
    {
      quote: 'The weekly digest is the one email the whole team opens. It replaced three different status docs.',
      name: 'Priya Natarajan',
      role: 'Head of Operations, Sample Labs',
    },
    {
      quote: 'Setting up goals took an afternoon, and for the first time everyone can see how their work connects.',
      name: 'Marcus Webb',
      role: 'Product Lead, Placeholder Inc.',
    },
  ],
  pricing: {
    eyebrow: 'Pricing',
    title: 'Simple plans that grow with your team',
    subtitle: 'Start with a 14-day free trial. Switch plans or cancel whenever you like.',
  },
  changelog: {
    eyebrow: 'Changelog',
    title: 'Shipping every few weeks',
    subtitle: 'The latest improvements to Acme Pulse.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions, answered',
  },
  finalCta: {
    title: 'Give your team one place to see the week',
    subtitle: 'Try every feature free for 14 days. Bring your team along from day one.',
  },
}

export type PricingTier = {
  name: string
  description: string
  /** Price per member per month, in `currency`. `null` shows "Custom". */
  price: { monthly: number; yearly: number } | null
  cta: Link
  featured?: boolean
  features: string[]
}

export const pricing = {
  currency: 'USD',
  // Shown next to the yearly option.
  yearlyNote: '2 months free',
  priceUnit: 'per member / month',
  tiers: [
    {
      name: 'Starter',
      description: 'For small teams that want one shared view of their week.',
      price: { monthly: 12, yearly: 10 },
      cta: { label: 'Start free trial', href: 'https://app.example.com/signup?plan=starter' },
      features: ['Up to 10 members', '3 live dashboards', 'Weekly digest', '2 integrations', 'Email support'],
    },
    {
      name: 'Team',
      description: 'For growing teams that plan around shared goals.',
      price: { monthly: 24, yearly: 20 },
      cta: { label: 'Start free trial', href: 'https://app.example.com/signup?plan=team' },
      featured: true,
      features: [
        'Unlimited members',
        'Unlimited dashboards',
        'Goals and check-ins',
        'Smart alerts',
        'All integrations',
        'Priority support',
      ],
    },
    {
      name: 'Business',
      description: 'For organizations with security and compliance needs.',
      price: null,
      cta: { label: 'Talk to sales', href: 'mailto:sales@example.com' },
      features: [
        'Everything in Team',
        'Single sign-on (SSO)',
        'Custom roles',
        'Audit log',
        'Invoice billing',
        'Dedicated success manager',
      ],
    },
  ] satisfies PricingTier[],
  // Rows for the comparison table on /pricing. `true` shows a check, `false` a dash.
  comparison: [
    { feature: 'Members', values: ['Up to 10', 'Unlimited', 'Unlimited'] },
    { feature: 'Live dashboards', values: ['3', 'Unlimited', 'Unlimited'] },
    { feature: 'Weekly digest', values: [true, true, true] },
    { feature: 'Integrations', values: ['2', 'All', 'All'] },
    { feature: 'Goals and check-ins', values: [false, true, true] },
    { feature: 'Smart alerts', values: [false, true, true] },
    { feature: 'Single sign-on (SSO)', values: [false, false, true] },
    { feature: 'Custom roles and audit log', values: [false, false, true] },
    { feature: 'Support', values: ['Email', 'Priority', 'Dedicated manager'] },
  ] satisfies { feature: string; values: (string | boolean)[] }[],
}
