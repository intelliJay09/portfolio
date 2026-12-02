// One source of truth for how the site describes Jacqueline: page metadata, social cards and
// structured data all read from here, so the positioning cannot drift between them.
//
// Every claim below is on her LinkedIn or in her canonical work history. Do not add a figure
// here unless it is verified there.

export const SITE = {
  url: 'https://jacquelineamoako.com',
  name: 'Jacqueline Amoako',
  legalName: 'Jacqueline Frempomah Amoako',
  role: 'Lifecycle & Growth Marketer',
  // All three disciplines in about 60 characters, for page titles and share cards that cut off
  headline: 'Lifecycle Marketing, Support & Frontend',
  // The three things she is hired for, in the order the hero shows them
  disciplines: ['Lifecycle & Growth Marketing', 'Technical Customer Support', 'Frontend Development'],
  // The plain sentence a recruiter should be able to repeat after five seconds
  tagline: 'I build websites and automate customer journeys.',
  description:
    'I work in lifecycle marketing, technical customer support and frontend development, from Accra. I build websites and the email and WhatsApp automation that bring customers in and keep them coming back.',
  email: 'hello@jacquelineamoako.com',
  location: { city: 'Accra', country: 'Ghana' },
  ogImage: {
    url: 'https://jacquelineamoako.com/images/jacqueline-amoako-og-image.png',
    width: 3000,
    height: 1575,
    alt: 'Jacqueline Amoako, lifecycle marketing, technical customer support and frontend development',
  },
  sameAs: [
    'https://linkedin.com/in/jacqueline-frempomah-amoako',
    'https://github.com/intelliJay09',
    'https://www.wikidata.org/wiki/Q138331544',
  ],
  keywords: [
    'lifecycle marketing',
    'growth marketing',
    'customer lifecycle automation',
    'email marketing automation',
    'WhatsApp automation',
    'CRM automation',
    'customer onboarding',
    'customer retention',
    'win-back campaigns',
    'ActiveCampaign',
    'Make.com',
    'Next.js developer',
    'frontend developer Ghana',
    'Accra',
  ],
  knowsAbout: [
    'Lifecycle marketing',
    'Customer onboarding',
    'Email automation',
    'WhatsApp automation',
    'CRM automation',
    'Customer retention',
    'Win-back campaigns',
    'Technical customer support',
    'Customer success',
    'Frontend development',
    'React',
    'Next.js',
  ],
  // Current roles, as in her canonical work history
  employers: ['Zera | Automated Revenue Systems', 'Command Space'],
  education: [
    { name: 'BSc Information Technology', school: 'Ghana Communication Technology University' },
    { name: 'Diploma in Software Engineering', school: 'IPMC Ghana' },
  ],
} as const

export const PAGES = {
  about: {
    title: 'About',
    description:
      'I work in lifecycle marketing, technical customer support and frontend development, from Accra. I run customer journeys by email and WhatsApp, solve customers’ problems, and build websites in React and Next.js.',
  },
  portfolio: {
    title: 'Portfolio',
    description:
      'See the websites, apps and CRMs I’ve built, the customer journeys I’ve automated for clients, and the times I fixed what broke.',
  },
  contact: {
    title: 'Contact',
    description:
      'Get in touch about lifecycle marketing, technical customer support or frontend development work.',
  },
} as const
