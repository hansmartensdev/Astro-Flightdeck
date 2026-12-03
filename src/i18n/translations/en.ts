/**
 * Site copy — English (default locale).
 *
 * This file is yours: upgrades never overwrite it. Put page copy here and use
 * it with `const t = useTranslations(locale); t('portfolio.hero.role')`.
 * Any key from src/i18n/ui.ts can also be overridden here.
 *
 * Other locales live next to this file (es.ts, fr.ts, …). Missing keys fall
 * back to English.
 */
const en = {
  site: {
    tagline: 'Changelogs and roadmaps for software teams',
  },

  meta: {
    portfolio: {
      title: 'Free open-source Astro 7 theme',
      description: 'A free, lightning-fast Astro 7 starter theme to build anything on.',
    },
    newsletter: {
      title: 'Confirm your subscription',
      description: 'Confirm that you want new posts by email.',
    },
    contact: {
      title: 'Contact',
      description: "Starting something new? Tell me about your project and I'll get back to you within one working day.",
    },
    home: {
      title: 'Uptime, speed and visitors for your sites',
      description: 'Flightdeck checks your sites every 30 seconds, measures how fast they feel to real visitors, and tells you the moment something breaks.',
    },
    pricing: {
      title: 'Pricing',
      description: 'Start free with one site. Every plan has uptime checks and alerts; pay per month or per year.',
    },
  },

  announcement: {
    label: 'Announcement',
    /** The demo's bar: switch it off in aurora.config.mjs → announcement.show. */
    first: {
      tag: 'New',
      title: 'Flightdeck 2.0',
      text: 'Alerts in Slack, and a status page for every site.',
    },
    docs: {
      title: 'Docs',
      text: 'Set up your first site in five minutes.',
    },
  },

  nav: {
    docs: 'Docs',
    /** The About page in the menu: one person's site. */
    about: 'About',
    navigate: 'Navigate',
    getInTouch: 'Get in touch',
    projects: 'Projects',
    services: 'Services',
    github: 'Astro Flightdeck on GitHub',
    features: 'Features',
    pricing: 'Pricing',
    startFree: 'Start free',
  },

  footer: {
    /** The colour switch (site/ColorSwitch.astro). */
    colour: 'Colour',
    colours: { blue: 'Blue', violet: 'Violet', emerald: 'Emerald' },
    backToTop: 'Back to top',
    /** The credit beside the copyright: "Built with Astro Flightdeck by Hans Martens".
     *  It links to the theme and to its maker; MIT lets you remove it. */
    creditWith: 'Built with',
    creditBy: 'by',
    work: 'Work',
    /** The column with About, Blog and Contact. */
    more: 'More',
    /** The demo's column with the theme's links (aurora.config.mjs → showcase). */
    theme: 'The theme',
    license: 'License',
    product: 'Product',
  },



  /**
   * The forms' own messages, beside Velocity's under `form` in src/i18n/ui.ts
   * (patterns/ContactForm.astro, patterns/NewsletterForm.astro).
   */
  form: {
    tooMany: 'Too many attempts from your connection. Please try again in a minute.',
    confirmSent: 'Almost done: check your inbox and click the link in the email to confirm.',
  },

  /** The email a contact form message arrives in (src/lib/resend.ts). {name}, {site}. */
  contactMail: {
    subject: 'Message from {name} via {site}',
    via: 'Sent with the contact form on {site}. Reply to answer.',
  },

  /** The email that confirms a newsletter signup (src/lib/resend.ts). {site}. */
  newsletterMail: {
    subject: 'Confirm your subscription to {site}',
    intro: 'Please confirm that you want an email from {site} when a new post is published.',
    button: 'Confirm my subscription',
    ignore: "Didn't ask for this? Then ignore this email: your address won't be added.",
  },

  /** The page the confirmation link opens (views/NewsletterView.astro). */
  newsletterPage: {
    eyebrow: 'Newsletter',
    title: 'Confirm your subscription',
    text: 'Click the button to confirm that you want new posts by email.',
    button: 'Confirm',
    done: 'Subscription confirmed',
    doneText: "Thanks. You'll get an email when a new post is published.",
    expired: "This link has expired or isn't valid. Subscribe again in the footer of any page to get a new link.",
    failed: 'Something went wrong. Please try again later.',
    busy: 'Too many attempts from your connection. Please try again in a minute.',
    back: 'To the blog',
  },

  /** The privacy page (views/PrivacyView.astro); its text is in src/i18n/privacy/. */
  privacy: {
    badge: 'Privacy',
    title: 'Privacy',
    description: 'What this website does with your personal data, and your rights.',
    lead: 'What this website collects, why, and what happens to it.',
    updated: 'Last updated: {date}',
    link: 'Privacy',
  },

  /** Comments under a post (site/Comments.astro). */
  comments: {
    title: 'Comments',
    requiresJs: 'The comments need JavaScript to load.',
    loadError: "The comments couldn't be loaded. Please try again later.",
  },


  // With aurora.config.mjs → pricing off, the closing band uses these.
  home: {
    footerTagline: 'Uptime, speed and visitors for every site you look after, on one page.',
    hero: {
      badge: 'New: alerts in Slack',
      line1: 'Know your sites are',
      line2: 'up, fast and found',
      lead: 'Flightdeck checks your sites every 30 seconds, measures how fast they feel to real visitors, and tells you the moment something breaks.',
      primary: 'Start free',
      secondary: 'See how it works',
      note: 'Free for one site. No card needed.',
    },
    mock: {
      label: 'The Flightdeck dashboard',
      sub: '4 sites · checked every 30 seconds from 12 regions',
      d30: '30 days',
      d7: '7 days',
      h24: '24 hours',
      uptime: 'Uptime, 30 days',
      response: 'Response time',
      visitors: 'Visitors',
      vitals: 'Web Vitals',
      passing: 'Passing',
      chartVisitors: 'Visitors',
      chartResponse: 'Response time by day',
    },
    logos: {
      title: 'Used by teams at',
      names: ['Northwind', 'Lumora', 'Peakline', 'Fernhill', 'Harbour', 'Quanta'],
    },
    features: {
      eyebrow: 'Features',
      title: 'Everything about your sites, on one page',
      lead: 'Uptime, speed and visitors used to be three tools. Flightdeck puts them side by side, per site and per client.',
      items: [
        {
          icon: 'activity',
          title: 'Uptime every 30 seconds',
          body: 'Checks from twelve regions, so one slow network never wakes you at night.',
        },
        {
          icon: 'gauge',
          title: 'Core Web Vitals',
          body: 'LCP, INP and CLS from real visitors, per page, with the change since last week.',
        },
        {
          icon: 'bell-ring',
          title: 'Alerts where you are',
          body: 'Email, Slack or a webhook, with the first error and the region it came from.',
        },
        {
          icon: 'users',
          title: 'Visitors without cookies',
          body: 'Pages, sources and countries, counted without cookies or a banner.',
        },
        {
          icon: 'globe',
          title: 'A status page per site',
          body: 'A public page for your clients, on your own domain, updated by itself.',
        },
        {
          icon: 'file-text',
          title: 'Monthly reports',
          body: 'A PDF per client with uptime, speed and visitors, sent on the first of the month.',
        },
      ],
    },
    alerts: {
      eyebrow: 'Alerts',
      title: 'Hear about it before',
      titleHighlight: 'your client does',
      body: 'When a site stops answering, Flightdeck checks again from two other regions. Only when they agree does it send the alert, with the error, the region and a link to the check.',
      points: [
        'Confirmed from three regions',
        'Quiet hours per person',
        'A second alert when it is fixed',
      ],
      items: [
        {
          title: 'api.northwind.io is down',
          detail: '502 Bad Gateway · Frankfurt, London, Virginia',
          time: '09:41',
        },
        {
          title: 'shop.northwind.io is slow',
          detail: 'LCP 3.8 s on /checkout · was 1.9 s',
          time: '09:12',
        },
        {
          title: 'api.northwind.io is up again',
          detail: 'Down for 4 minutes',
          time: '09:45',
        },
      ],
    },
    steps: {
      eyebrow: 'How it works',
      title: 'Set up in five minutes',
      items: [
        {
          title: 'Add your site',
          body: 'Paste the address. Flightdeck starts checking it at once.',
        },
        {
          title: 'Add one line',
          body: 'The script for Web Vitals and visitors is 1 kB, with no cookies.',
        },
        {
          title: 'Choose your alerts',
          body: 'Pick who hears about what, and where: email, Slack or a webhook.',
        },
      ],
    },
    numbers: {
      eyebrow: 'In numbers',
      title: 'Checking the web, around the clock',
      items: [
        {
          value: '12',
          label: 'regions',
        },
        {
          value: '2,880',
          label: 'checks a day per site',
        },
        {
          value: '1 kB',
          label: 'script, no cookies',
        },
        {
          value: '30 s',
          label: 'between checks',
        },
      ],
    },
    pricing: {
      eyebrow: 'Pricing',
      title: 'Start free, grow when you need to',
      lead: 'Every plan has uptime checks and alerts. Pay per month or per year, and cancel at any time.',
      compare: 'Compare the plans',
    },
    quotes: {
      eyebrow: 'What people say',
      title: 'Studios and shops use it every day',
      items: [
        {
          quote: 'We had three monitoring tools and a spreadsheet. Now we have one page per client, and the clients read it themselves.',
          name: 'Mara Jensen',
          role: 'Studio lead, Fernhill',
        },
        {
          quote: 'The Web Vitals per page showed us the one template that made the whole shop slow. Fixed in an afternoon.',
          name: 'Tom Okafor',
          role: 'Developer, Peakline',
        },
        {
          quote: 'The status page answered our clients before they emailed us. That alone pays for the plan.',
          name: 'Lina Berg',
          role: 'Founder, Harbour',
        },
      ],
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Questions and answers',
      items: [
        {
          question: 'Is there a free plan?',
          answer: 'Yes. Starter is free for one site, with checks every five minutes and email alerts.',
        },
        {
          question: 'Do I need a cookie banner for the visitor counts?',
          answer: 'No. Flightdeck counts visits without cookies and without storing anything in the browser.',
        },
        {
          question: 'Can I cancel at any time?',
          answer: 'Yes. Cancelling stops the next payment, and your sites stay on Starter.',
        },
        {
          question: 'Where is my data kept?',
          answer: 'In the EU, on servers in Frankfurt and Amsterdam.',
        },
      ],
    },
    closing: {
      eyebrow: 'Start today',
      title: 'Your sites, watched while you sleep',
      lead: 'Free for one site. Set up in five minutes.',
      primary: 'Start free',
      secondary: 'Read the docs',
    },
  },

  /** The pictures in the features' cards (saas/Bento.astro). */
  bento: {
    topPages: 'Top pages this week',
    visitors: 'Visitors',
    statusAll: 'All systems up',
    parts: ['Website', 'API', 'Checkout'],
    /** The alert in the "Alerts" card. */
    alertDown: 'api.northwind.io is down',
    alertDetail: 'Timeout after 10 s, seen from Frankfurt and Ashburn',
    alertUp: 'api.northwind.io is up again after 4 min',
    alertNow: 'now',
    /** The report in the "Monthly reports" card. */
    reportTitle: 'Northwind, November',
    reportRows: ['Uptime', 'LCP, median', 'Visitors'],
  },

  plans: {
    flag: 'Most chosen',
    perMonth: 'a month',
    perYear: 'a year',
    free: 'for ever',
    items: [
      {
        name: 'Starter',
        lead: 'For one site and a side project.',
        cta: 'Start free',
        monthly: '€0',
        yearly: '€0',
        features: ['1 site', 'Checks every 5 minutes', 'Email alerts', '7 days of history'],
      },
      {
        name: 'Team',
        lead: 'For a studio with a handful of client sites.',
        cta: 'Try Team for 14 days',
        monthly: '€19',
        yearly: '€190',
        features: [
          '10 sites',
          'Checks every 30 seconds',
          'Slack and email alerts',
          'Web Vitals and visitors',
          'A status page per site',
          '1 year of history',
        ],
      },
      {
        name: 'Agency',
        lead: 'For agencies that look after many sites.',
        cta: 'Get in touch',
        monthly: '€59',
        yearly: '€590',
        features: [
          '50 sites',
          'Everything in Team',
          'Status pages on your own domain',
          'Reports for clients',
          'Unlimited team members',
        ],
      },
    ],
  },

  pricingPage: {
    badge: 'Pricing',
    line1: 'Simple plans,',
    line2: 'no surprises',
    lead: 'Start free with one site. Every plan has uptime checks and alerts; pay per month or per year and cancel at any time.',
    billing: 'Billing',
    monthly: 'Monthly',
    yearly: 'Yearly',
    yearlyNote: '2 months free',
    closing: {
      eyebrow: 'Not sure yet?',
      title: 'Try Team free for 14 days',
      lead: 'No card needed. At the end, choose a plan or stay on Starter.',
      primary: 'Start the trial',
      secondary: 'Ask a question',
    },
    compare: {
      eyebrow: 'Compare',
      title: 'What each plan includes',
      feature: 'Feature',
      included: 'Included',
      notIncluded: 'Not included',
      rows: [
        {
          label: 'Sites',
          starter: '1',
          team: '10',
          agency: '50',
        },
        {
          label: 'Time between checks',
          starter: '5 minutes',
          team: '30 seconds',
          agency: '30 seconds',
        },
        {
          label: 'Regions',
          starter: '3',
          team: '12',
          agency: '12',
        },
        {
          label: 'Email alerts',
          starter: '+',
          team: '+',
          agency: '+',
        },
        {
          label: 'Slack and webhooks',
          starter: '-',
          team: '+',
          agency: '+',
        },
        {
          label: 'Core Web Vitals',
          starter: '-',
          team: '+',
          agency: '+',
        },
        {
          label: 'Visitors without cookies',
          starter: '-',
          team: '+',
          agency: '+',
        },
        {
          label: 'Status pages',
          starter: '-',
          team: '1 per site',
          agency: '1 per site',
        },
        {
          label: 'Status pages on your own domain',
          starter: '-',
          team: '-',
          agency: '+',
        },
        {
          label: 'Monthly client reports',
          starter: '-',
          team: '-',
          agency: '+',
        },
        {
          label: 'History',
          starter: '7 days',
          team: '1 year',
          agency: '2 years',
        },
        {
          label: 'Team members',
          starter: '1',
          team: '5',
          agency: 'Unlimited',
        },
      ],
    },
  },

  closingContact: {
    eyebrow: "Let's talk",
    title: "Let's talk about what you need",
    lead: 'The first talk is free and informative, with no obligations. And from the first conversation to the final delivery, it\'s me.',
    primary: 'Send a message',
    secondary: 'See the projects',
    blog: 'Read the blog',
  },

  // The portfolio homepage (aurora.config.mjs → homepage: 'portfolio').
  /** The homepage (views/PortfolioHomeView.astro): Astro Rocket 2.7's words. */
  portfolio: {
    hero: {
      badge: 'Available for new projects',
      /** The heading is the site's name (site.config.ts → name), a dash and
       *  this role. A developer writes 'Developer', a designer 'Web Designer'. */
      role: 'Web Designer & Developer',
      lead: 'I design and build fast, accessible websites with Astro, from the first sketch to the day the site goes live.',
      /** To the projects (to About with projects off). */
      primary: 'See my work',
      /** To the contact page. */
      secondary: 'Get in touch',
    },
    /** The running row under the hero: 2.7's stack strip. */
    ticker: {
      p1: 'Astro',
      p2: 'Tailwind CSS',
      p3: 'TypeScript',
      p4: 'React',
      p5: 'GitHub',
      p6: 'Vercel',
      p7: 'Claude',
    },
    services: {
      eyebrow: 'What I do',
      title: 'Design, build, optimise',
      lead: 'Every project gets all three services.',
      learnMore: 'Learn more',
      items: [
        { icon: 'layout', title: 'Web Design', body: 'Interfaces that feel obvious. Layouts shaped around your content, your brand, and how people actually read on a screen.' },
        { icon: 'code', title: 'Web Development', body: 'Sites built to last. Astro, Tailwind, and a clean architecture: fast on day one, easy to maintain on day 500.' },
        { icon: 'trending-up', title: 'Web Optimisation', body: 'SEO, Core Web Vitals, and accessibility, built in from day one so your site ranks, loads well, and works for every visitor.' },
      ],
    },
    workWithMe: {
      eyebrow: 'Work with me',
      title: "Let's build your website",
      lead: 'What you get when we work together.',
      cta: 'Read my services page',
      items: [
        { icon: 'palette', title: 'Custom design', body: 'Designed around your business, your content, and your customers.' },
        { icon: 'zap', title: 'A lightning-fast website', body: 'Pages that open instantly, on every phone and every connection.' },
        { icon: 'search', title: 'Found by Google and AI', body: 'Every page built so search engines and AI assistants read it cleanly and customers can find you.' },
        { icon: 'shield-check', title: 'Zero maintenance', body: 'Kept up to date and secure with the care plan, so you can focus on your business.' },
      ],
    },
    work: {
      eyebrow: 'Selected work',
      title: "Projects I've built",
      all: 'View all projects',
    },
    quotes: {
      eyebrow: 'Testimonials',
      title: 'What clients say',
      items: [
        { quote: 'The new site launched on time and hit every goal we set. Performance improved dramatically: load times dropped and the feedback from our customers has been overwhelmingly positive.', name: 'Alex Morgan', role: 'Founder, Bright Studio', label: 'Bright Studio' },
        { quote: 'Straightforward from first conversation to final handover. The right questions were asked, we were kept in the loop throughout, and the end result exceeded what we imagined. Would recommend without hesitation.', name: 'Sarah Chen', role: 'CEO, Luma Agency', label: 'Luma Agency' },
      ],
    },
    about: {
      eyebrow: 'About me',
      title: 'Designer, developer,',
      titleHighlight: 'and blogger.',
      body: 'Sixteen years of hands-on experience, based in Amsterdam and available for clients worldwide. I build with Astro because it aligns with how I think about the web: lean, purposeful, and built to last.',
      body2: 'On the blog, I share the ideas and decisions that shape my work.',
      more: 'More about me',
      statsIntro: 'A few things about me.',
      years: '16',
      yearsLabel: 'Years Experience',
      astro: 'Building with Astro',
      worldwide: 'Working worldwide',
      basedIn: 'Based in Amsterdam',
    },
    posts: {
      eyebrow: 'From the blog',
      title: 'Featured',
      all: 'View all posts',
    },
  },



  /** The projects overview and a project's page (views/ProjectsIndexView.astro,
   *  views/ProjectView.astro): Rocket 2.7's text. */
  projectsPage: {
    readMore: 'View the project',
    /** The gallery in a project's split hero (site/ProjectCarousel.astro). */
    gallery: {
      roledescription: 'gallery',
      slide: 'slide',
      position: '{n} of {total}',
      previous: 'Previous picture',
      next: 'Next picture',
      choose: 'Choose a picture',
      goTo: 'Go to picture {n}',
      label: '{title}: pictures',
    },
    title: 'Projects',
    description: 'Selected work — websites, tools, and open-source projects built by Astro Flightdeck.',
    heroBadge: 'Selected work',
    heroDescription: "Work I'm most proud of.",
    tags: 'Projects by topic',
    pageTitle: 'Projects — Page {page}',
    pageDescription: 'Page {page} of {total} — selected work, tools, and open-source projects by Astro Flightdeck.',
    pageBadge: 'Page {page} of {total}',
    pagination: 'More pages of projects',
    tagTitle: '#{tag} — Projects',
    tagDescription: 'Projects tagged "{tag}".',
    tagBadge: 'Tag',
    tagCountOne: '{count} project tagged "{tag}".',
    tagCountOther: '{count} projects tagged "{tag}".',
    tagBackToAll: 'Back to all projects',
    empty: 'No projects found.',
    back: 'Back to Projects',
    more: 'More projects',
    allProjects: 'All projects',
    facts: 'About the project',
    client: 'Client',
    category: 'Category',
    year: 'Year',
    services: 'Services',
    visit: 'Visit the site',
    code: 'View the code',
    cta: {
      badge: "Let's talk",
      heading: "Let's talk about what you need",
      lead: "Every website I build is its own custom design, made with the care you see here. Tell me what you have in mind.",
      primary: 'Send a message',
      secondary: 'More about me',
    },
    closing: {
      heading: 'Have a project in mind?',
      lead: "Whether it's a new build or something that needs a fresh perspective — I'd love to hear about it.",
    },
    categories: {
      all: 'All',
      website: 'Website',
      product: 'Product',
      'open-source': 'Open source',
    },
  },

  /** The blog overview, its pages and tag pages, and a post's page
   *  (views/BlogIndexView.astro, layouts/BlogLayout.astro): Rocket 2.7's text. */
  /** The floating bar under a post (components/blog/ShareBar.astro). */
  shareBar: {
    label: 'Share this post',
    share: 'Share',
    copy: 'Copy the link',
    copied: 'The link was copied.',
    shareOn: 'Share on {network}',
  },
  blogPage: {
    readMore: 'Read the post',
    description: 'The Astro Flightdeck blog: practical guides to setting up, configuring, and building with the theme.',
    heroBadge: 'All posts',
    heroDescription: 'Everything you need to know about Astro Flightdeck, explained in practical guides.',
    featured: 'Featured',
    allPosts: 'All posts',
    newestPosts: 'Newest posts',
    pageTitle: 'Blog — Page {page}',
    pageDescription: 'Page {page} of {total} — practical guides to setting up, configuring, and building with Astro Flightdeck.',
    pageBadge: 'Page {page} of {total}',
    pagination: 'More pages of posts',
    tags: 'Posts by topic',
    tagTitle: '#{tag} — Blog',
    tagDescription: 'Posts tagged "{tag}".',
    tagBadge: 'Tag',
    tagCountOne: '{count} post tagged "{tag}".',
    tagCountOther: '{count} posts tagged "{tag}".',
    tagBackToAll: 'Back to all posts',
    empty: 'No posts found.',
    toc: 'On this page',
    cta: {
      badge: 'Get started',
      heading: 'Ready to build?',
      lead: 'Clone Astro Flightdeck, pick a colour, and launch your next project in minutes.',
      button: 'Get Started',
    },
    categories: {
      all: 'All',
      product: 'Product',
      engineering: 'Engineering',
      writing: 'Writing',
    },
  },

  /** The About page (views/AboutView.astro): a person's page, the demo's
   *  web designer. The heading is the site's name and portfolio.hero.role. */
  about: {
    title: 'About me',
    description: 'Who I am, how I work and the tools I use.',
    hero: {
      badge: 'About me',
      lead: 'I design and build websites for small businesses and independent professionals, from Amsterdam, for clients anywhere.',
    },
    who: {
      eyebrow: 'Who I am',
      title: 'Sixteen years of building for the web',
      /** One paragraph each; add or remove lines as you like. */
      body: [
        "I've designed and built websites for sixteen years. Today I build them with Astro, Tailwind CSS and TypeScript, the tools this site is made with.",
        'I work on my own, so you talk to the person who does the work, from the first conversation to the day your site goes live.',
        "I'm based in Amsterdam and work with clients worldwide, by email, phone and video.",
      ],
    },
    how: {
      eyebrow: 'How I work',
      title: 'What every website I build gets',
      items: [
        { icon: 'zap', title: 'Fast pages', body: 'Pages load quickly on every phone and connection. I leave scripts out unless a page needs them, and check every site with Lighthouse.' },
        { icon: 'users', title: 'Built for everyone', body: 'Text people can read, buttons people can reach, and pages that work with a keyboard or a screen reader.' },
        { icon: 'wrench', title: 'Easy to look after', body: 'Clean code on Astro 7 and Tailwind CSS 4, so the site is easy to change and to keep up to date.' },
      ],
    },
    tools: {
      eyebrow: 'Tools I use',
      title: 'The tools behind my work',
    },
  },

  /** The Contact page (views/ContactView.astro): Rocket 2.7's text. */
  contact: {
    hero: {
      badge: 'Start a project',
      title: 'Tell me about your new project',
      description: "I'd love to hear from you. Send a message with the form below, or reach out on one of the other channels below.",
    },
    form: {
      title: 'Project details',
      submit: 'Send message',
      success: "Thanks, your message is on its way. I'll get back to you within one working day.",
      nameLabel: 'Your name',
      emailLabel: 'Email address',
      namePlaceholder: 'Jane Doe',
      emailPlaceholder: 'jane@example.com',
      subjectPlaceholder: 'A new website',
      messagePlaceholder: 'Tell me about your project…',
    },
    map: {
      ariaLabel: 'Map showing {name} location',
      placeholderTitle: 'Our location',
    },
    other: {
      title: 'Other channels',
      lead: 'Prefer a direct channel? Pick whichever works best.',
      email: 'Email',
      emailNote: 'Drop me a line',
      socialNote: 'Follow along',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
  },
  // The search page's line and its field: the whole site, not only articles.
  search: {
    description: 'Search this site.',
    placeholder: 'Search this site…',
    topicsBadge: 'Topics',
    topicsTitle: 'Browse by topic',
    topicsLead: 'What the posts and projects are about.',
    filterLabel: 'Show',
    filterAll: 'All',
    filterPosts: 'Posts',
    filterProjects: 'Projects',
    filterPages: 'Pages',
    typePost: 'Post',
    typeProject: 'Project',
    typePage: 'Page',
  },
};

export type SiteStrings = typeof en;
export default en;
