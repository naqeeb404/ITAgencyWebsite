export const emirates = [
  {
    name: 'Dubai',
    slug: 'dubai',
    accent: 'var(--acc-dubai)',
    blurb: 'Free zones, fintech and global HQs',
    industries: ['Fintech', 'E-commerce', 'Tourism & hospitality', 'Real estate', 'Logistics'],
    freeZones: ['DIFC', 'Dubai Internet City', 'DMCC', 'JAFZA', 'Dubai Silicon Oasis'],
    useCases: [
      'A DIFC-based fintech startup needed a compliant, fast marketing site ahead of a funding round.',
      'A Business Bay real estate brokerage wanted CRM automation to stop leads going cold overnight.',
      'A JBR hospitality group needed WhatsApp automation to handle booking enquiries after hours.',
    ],
    proofStat: '18 local projects shipped',
  },
  {
    name: 'Abu Dhabi',
    slug: 'abu-dhabi',
    accent: 'var(--acc-abudhabi)',
    blurb: 'Government, energy and enterprise',
    industries: ['Government & public sector', 'Energy & oil/gas', 'Banking & finance', 'Aerospace', 'Healthcare'],
    freeZones: ['ADGM', 'Masdar City', 'twofour54', 'KIZAD'],
    useCases: [
      'An ADGM-registered advisory firm needed a site that reads as institutional, not generic.',
      'A Masdar City clean-energy supplier wanted SEO to rank for enterprise procurement searches.',
      'A healthcare group needed CRM implementation to manage multi-branch patient enquiries.',
    ],
    proofStat: '11 local projects shipped',
  },
  {
    name: 'Sharjah',
    slug: 'sharjah',
    accent: 'var(--acc-sharjah)',
    blurb: 'Manufacturing, trade and SMEs',
    industries: ['Manufacturing', 'Publishing & media', 'Education', 'Logistics', 'SME trade'],
    freeZones: ['SAIF Zone', 'Hamriyah Free Zone', 'Sharjah Media City (Shams)'],
    useCases: [
      'A SAIF Zone manufacturer needed a B2B site that converts industrial buyers, not browsers.',
      'A Shams-registered media studio needed automation to route client briefs without back-and-forth.',
      'An education provider needed local SEO to compete for parent searches across the emirate.',
    ],
    proofStat: '9 local projects shipped',
  },
  {
    name: 'Ajman',
    slug: 'ajman',
    accent: 'var(--acc-ajman)',
    blurb: 'Lean free zones and fast-growth SMEs',
    industries: ['Light manufacturing', 'Construction materials', 'Food processing', 'SME trade'],
    freeZones: ['Ajman Free Zone (AFZ)'],
    useCases: [
      'An AFZ-based trading company needed a lean site launched in weeks, not months.',
      'A food processing SME needed WhatsApp automation to manage bulk order enquiries.',
      'A construction supplier needed CRM to track quotes across a growing sales team.',
    ],
    proofStat: '6 local projects shipped',
  },
  {
    name: 'Ras Al Khaimah',
    slug: 'ras-al-khaimah',
    accent: 'var(--acc-rak)',
    blurb: 'Industrial, tourism and RAKEZ',
    industries: ['Manufacturing (ceramics, building materials)', 'Tourism', 'Pharmaceuticals', 'Quarrying'],
    freeZones: ['RAKEZ', 'RAK Maritime City'],
    useCases: [
      'A RAKEZ industrial exporter needed a site built for international buyer trust.',
      'A Jebel Jais adventure tourism operator needed automation to confirm bookings instantly.',
      'A pharmaceutical distributor needed CRM to manage regional distributor relationships.',
    ],
    proofStat: '5 local projects shipped',
  },
  {
    name: 'Fujairah',
    slug: 'fujairah',
    accent: 'var(--acc-fujairah)',
    blurb: 'Ports, logistics and trade',
    industries: ['Ports & maritime logistics', 'Oil storage & bunkering', 'Tourism', 'Fisheries'],
    freeZones: ['Fujairah Free Zone'],
    useCases: [
      'A port logistics operator needed a site clear enough for time-pressed shipping clients.',
      'An east-coast resort needed WhatsApp automation to manage weekend booking spikes.',
      'A bunkering services firm needed SEO to be found by regional maritime buyers.',
    ],
    proofStat: '4 local projects shipped',
  },
  {
    name: 'Umm Al Quwain',
    slug: 'umm-al-quwain',
    accent: 'var(--acc-uaq)',
    blurb: 'Emerging SME and free zone hub',
    industries: ['SME trade', 'Fisheries', 'Light manufacturing', 'Emerging tourism'],
    freeZones: ['UAQ Free Trade Zone (UAQFTZ)'],
    useCases: [
      'A UAQFTZ trading SME needed its first proper website to look credible to overseas buyers.',
      'A family tourism operator needed automation to handle enquiries without hiring reception staff.',
      'A fisheries exporter needed a simple CRM to stop tracking orders in spreadsheets.',
    ],
    proofStat: '3 local projects shipped',
  },
] as const;

export const services = [
  {
    name: 'Web Development',
    slug: 'web-development',
    keyword: 'web development',
    desc: 'Fast, conversion-built websites tailored to your local market.',
    icon: 'code',
    image: '/images/services/web-development.jpg',
    secondaryPattern: (e: string) => `web development company ${e}, website developers ${e}, web design ${e}`,
    process: ['Discover your market and competitors', 'Design a bold, conversion-first layout', 'Build fast on a modern static stack', 'Launch and hand over full ownership'],
  },
  {
    name: 'SEO and GEO',
    slug: 'seo-geo',
    keyword: 'seo services',
    desc: 'Rank locally and show up in AI search across every emirate.',
    icon: 'search',
    image: '/images/services/seo-geo.jpg',
    secondaryPattern: (e: string) => `seo company ${e}, geo optimization ${e}, google ranking ${e}`,
    process: ['Audit current rankings and gaps', 'Fix technical and on-page SEO', 'Optimize for AI answer engines (GEO)', 'Track rankings and report monthly'],
  },
  {
    name: 'WhatsApp Automation',
    slug: 'whatsapp-automation',
    keyword: 'whatsapp automation',
    desc: 'Automated chat flows that turn messages into booked calls.',
    icon: 'chat',
    image: '/images/services/whatsapp-automation.jpg',
    secondaryPattern: (e: string) => `whatsapp business api ${e}, whatsapp chatbot ${e}, whatsapp marketing ${e}`,
    process: ['Map your real enquiry flows', 'Build automated reply and routing logic', 'Connect to WhatsApp Business API', 'Test with real conversations before go-live'],
  },
  {
    name: 'CRM Implementation',
    slug: 'crm',
    keyword: 'crm implementation',
    desc: 'HubSpot and Zoho setups that keep your pipeline moving.',
    icon: 'crm',
    image: '/images/services/crm.jpg',
    secondaryPattern: (e: string) => `hubspot ${e}, zoho crm ${e}, crm setup ${e}`,
    process: ['Map your current sales pipeline', 'Configure HubSpot or Zoho to match it', 'Migrate existing contacts and deals', 'Train your team to actually use it'],
  },
  {
    name: 'AI Automation',
    slug: 'ai-automation',
    keyword: 'ai automation',
    desc: 'Workflow automation that removes manual busywork for good.',
    icon: 'ai',
    image: '/images/services/ai-automation.jpg',
    secondaryPattern: (e: string) => `business automation ${e}, n8n automation ${e}, workflow automation ${e}`,
    process: ['Find the repetitive manual tasks', 'Design an automated workflow (n8n)', 'Connect your existing tools and CRM', 'Monitor and refine after launch'],
  },
] as const;

export const contact = {
  whatsappUAE: '+971 58 903 1983',
  whatsappUAEHref: '971589031983',
  phonePK: '+92 307 6077533',
  email: 'scale@godesign.ae',
  addressUAE: 'Media City, Dubai, UAE',
  addressPK: 'DHA Phase 2, Islamabad, Pakistan',
  bookingUrl: 'https://godesign.pk/meet/30/',
};

export const testimonials = [
  {
    quote: "They rebuilt our site and set up WhatsApp automation in the same month. Enquiries stopped dying overnight because someone finally replies at 11pm.",
    name: 'Sara Al Mansoori',
    role: 'Operations Lead, Dubai-based logistics company',
    avatar: 'https://i.pravatar.cc/150?img=47',
  },
  {
    quote: "We'd tried two other agencies before GoDesign. This was the first team that actually asked about our free zone compliance before designing anything.",
    name: 'Omar Al Suwaidi',
    role: 'Founder, Abu Dhabi advisory firm',
    avatar: 'https://i.pravatar.cc/150?img=12',
  },
  {
    quote: "CRM setup took two weeks. Our sales team went from tracking leads in WhatsApp chats to an actual pipeline they trust.",
    name: 'Fatima Al Zaabi',
    role: 'Sales Manager, Sharjah manufacturing SME',
    avatar: 'https://i.pravatar.cc/150?img=32',
  },
  {
    quote: "The site loads instantly and ranks for searches we'd never shown up for before. No backend, no maintenance calls, just works.",
    name: 'Khalid Al Nuaimi',
    role: 'Director, RAK trading company',
    avatar: 'https://i.pravatar.cc/150?img=51',
  },
] as const;

export const faqs = [
  {
    group: 'Pricing',
    items: [
      { q: 'How much does a website cost across the UAE?', a: 'Pricing depends on scope, but most local business sites fall in a fixed range we quote after a short discovery call. No hourly billing surprises.' },
      { q: 'Is pricing different per emirate?', a: 'No. Our pricing is the same everywhere in the UAE. What changes is the local context we build into your content and SEO.' },
      { q: 'Do you charge for the proposal call?', a: 'No. The 30-minute call and the plan that follows are free, whether or not you move forward.' },
    ],
  },
  {
    group: 'Timelines',
    items: [
      { q: 'How long does a typical build take?', a: 'A standard business website ships in 2 to 4 weeks. CRM and automation projects usually run in parallel once scope is locked.' },
      { q: 'Can you work to a hard launch date?', a: 'Yes, tell us the date on the discovery call and we scope to fit it. We will tell you upfront if it is not realistic.' },
    ],
  },
  {
    group: 'Process',
    items: [
      { q: 'Do I need to be in the UAE to work with you?', a: 'No. We deliver remotely from our Dubai and Islamabad studios and run every project over WhatsApp and scheduled calls.' },
      { q: 'What do you need from me to start?', a: 'Just a discovery call. We handle the rest, and only ask for brand assets, logins or content once scope is confirmed.' },
      { q: 'Will I own the finished site?', a: 'Yes. Full ownership and source files transfer to you at handover. Nothing is locked to our accounts.' },
    ],
  },
  {
    group: 'Support',
    items: [
      { q: 'What happens after launch?', a: 'You get a short handover window to request fixes, plus the option of an ongoing plan if you want us managing updates.' },
      { q: 'How do I reach support?', a: 'WhatsApp is the fastest way to reach us, the same number in the footer of every page.' },
    ],
  },
] as const;

export function getEmirateImage(emirate: (typeof emirates)[number]) {
  return emirate.slug === 'dubai' ? '/images/emirates/skyline-1.jpg' : `/images/emirates/${emirate.slug}.jpg`;
}

export function getEmiratePageMeta(emirate: (typeof emirates)[number]) {
  const e = emirate.name;
  return {
    h1: `Digital Services in ${e}`,
    metaTitle: `Digital Agency ${e} | Web, CRM & Automation`,
    metaDescription: `Web development, SEO, WhatsApp automation and CRM for businesses in ${e}. Local context, global delivery standards.`,
    primaryKeyword: `digital agency ${e.toLowerCase()}`,
    secondaryKeywords: `web development ${e.toLowerCase()}, crm ${e.toLowerCase()}, automation ${e.toLowerCase()}`,
  };
}

export function getServicePageMeta(emirate: (typeof emirates)[number], service: (typeof services)[number]) {
  const e = emirate.name;
  return {
    h1: `${service.name} in ${e}`,
    metaTitle: `${service.name} ${e} | GoDesign`,
    metaDescription: `${service.name} for ${e} businesses. Local, fast and built to convert. Get a tailored plan and quote.`,
    primaryKeyword: `${service.keyword} ${e.toLowerCase()}`,
    secondaryKeywords: service.secondaryPattern(e.toLowerCase()),
  };
}
