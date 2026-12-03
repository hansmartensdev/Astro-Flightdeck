/**
 * Site copy — French. A translation of en.ts: same keys, in the same order.
 * Missing keys fall back to English.
 */
import type { SiteStrings } from './en';

const fr: SiteStrings = {
  site: {
    tagline: 'Changelogs et feuilles de route pour les équipes logicielles',
  },
  meta: {
    portfolio: {
      title: 'Thème Astro 7 gratuit et open source',
      description: 'Un thème de démarrage Astro 7 gratuit et ultrarapide pour tout construire.',
    },
    newsletter: {
      title: 'Confirmez votre abonnement',
      description: 'Confirmez que vous souhaitez recevoir les nouveaux articles par e-mail.',
    },
    contact: {
      title: 'Contact',
      description:
        'Vous démarrez quelque chose de nouveau ? Parlez-moi de votre projet et je vous réponds sous un jour ouvré.',
    },
    home: {
      title: 'Disponibilité, vitesse et visites de vos sites',
      description: 'Flightdeck vérifie vos sites toutes les 30 secondes, mesure leur rapidité pour les vrais visiteurs et vous prévient dès que quelque chose casse.',
    },
    pricing: {
      title: 'Tarifs',
      description: "Commencez gratuitement avec un site. Chaque formule comprend les vérifications et les alertes ; payez au mois ou à l'année.",
    },
  },
  announcement: {
    label: 'Annonce',
    first: {
      tag: 'Nouveau',
      title: 'Flightdeck 2.0',
      text: 'Des alertes dans Slack, et une page de statut pour chaque site.',
    },
    docs: {
      title: 'Docs',
      text: 'Configurez votre premier site en cinq minutes.',
    },
  },
  nav: {
    docs: 'Documentation',
    about: 'À propos',
    navigate: 'Navigation',
    getInTouch: 'Me contacter',
    projects: 'Projets',
    services: 'Services',
    github: 'Astro Flightdeck sur GitHub',
    features: 'Fonctionnalités',
    pricing: 'Tarifs',
    startFree: 'Commencer gratuitement',
  },
  footer: {
    /** The colour switch (site/ColorSwitch.astro). */
    colour: 'Couleur',
    colours: { blue: 'Bleu', violet: 'Violet', emerald: 'Émeraude' },
    backToTop: 'Retour en haut',
    creditWith: 'Réalisé avec',
    creditBy: 'par',
    work: 'Travaux',
    more: 'Plus',
    theme: 'Le thème',
    license: 'Licence',
    product: 'Produit',
  },
  form: {
    tooMany: 'Trop de tentatives depuis votre connexion. Veuillez réessayer dans une minute.',
    confirmSent:
      "Presque terminé : vérifiez votre boîte de réception et cliquez sur le lien de l'e-mail pour confirmer.",
  },
  contactMail: {
    subject: 'Message de {name} via {site}',
    via: 'Envoyé avec le formulaire de contact de {site}. Répondez à cet e-mail pour répondre.',
  },
  newsletterMail: {
    subject: 'Confirmez votre abonnement à {site}',
    intro:
      'Veuillez confirmer que vous souhaitez recevoir un e-mail de {site} à chaque nouvel article publié.',
    button: 'Confirmer mon abonnement',
    ignore:
      "Vous n'avez pas fait cette demande ? Ignorez alors cet e-mail : votre adresse ne sera pas ajoutée.",
  },
  newsletterPage: {
    eyebrow: 'Newsletter',
    title: 'Confirmez votre abonnement',
    text: 'Cliquez sur le bouton pour confirmer que vous souhaitez recevoir les nouveaux articles par e-mail.',
    button: 'Confirmer',
    done: 'Abonnement confirmé',
    doneText: 'Merci. Vous recevrez un e-mail à chaque nouvel article publié.',
    expired:
      "Ce lien a expiré ou n'est pas valide. Abonnez-vous à nouveau en bas de n'importe quelle page pour recevoir un nouveau lien.",
    failed: "Une erreur s'est produite. Veuillez réessayer plus tard.",
    busy: 'Trop de tentatives depuis votre connexion. Veuillez réessayer dans une minute.',
    back: 'Retour au blog',
  },
  privacy: {
    badge: 'Confidentialité',
    title: 'Confidentialité',
    description: 'Ce que ce site fait de vos données personnelles, et vos droits.',
    lead: "Ce que ce site collecte, pourquoi, et ce qu'il en advient.",
    updated: 'Dernière mise à jour : {date}',
    link: 'Confidentialité',
  },
  comments: {
    title: 'Commentaires',
    requiresJs: 'Les commentaires ont besoin de JavaScript pour se charger.',
    loadError: "Les commentaires n'ont pas pu être chargés. Veuillez réessayer plus tard.",
  },
  home: {
    footerTagline: 'Disponibilité, vitesse et visites de tous les sites dont vous vous occupez, sur une seule page.',
    hero: {
      badge: 'Nouveau : alertes dans Slack',
      line1: 'Sachez que vos sites sont',
      line2: 'en ligne, rapides et trouvés',
      lead: 'Flightdeck vérifie vos sites toutes les 30 secondes, mesure leur rapidité pour les vrais visiteurs et vous prévient dès que quelque chose casse.',
      primary: 'Commencer gratuitement',
      secondary: 'Voir comment ça marche',
      note: 'Gratuit pour un site. Sans carte bancaire.',
    },
    mock: {
      label: 'Le tableau de bord de Flightdeck',
      sub: '4 sites · vérifiés toutes les 30 secondes depuis 12 régions',
      d30: '30 jours',
      d7: '7 jours',
      h24: '24 heures',
      uptime: 'Disponibilité, 30 jours',
      response: 'Temps de réponse',
      visitors: 'Visiteurs',
      vitals: 'Web Vitals',
      passing: 'Réussi',
      chartVisitors: 'Visiteurs',
      chartResponse: 'Temps de réponse par jour',
    },
    logos: {
      title: 'Utilisé par les équipes de',
      names: ['Northwind', 'Lumora', 'Peakline', 'Fernhill', 'Harbour', 'Quanta'],
    },
    features: {
      eyebrow: 'Fonctionnalités',
      title: 'Tout sur vos sites, sur une seule page',
      lead: "Disponibilité, vitesse et visites, c'était trois outils. Flightdeck les réunit côte à côte, par site et par client.",
      items: [
        {
          icon: 'activity',
          title: 'Disponibilité toutes les 30 secondes',
          body: "Des vérifications depuis douze régions, pour qu'un réseau lent ne vous réveille jamais la nuit.",
        },
        {
          icon: 'gauge',
          title: 'Core Web Vitals',
          body: "LCP, INP et CLS mesurés chez les vrais visiteurs, par page, avec l'écart depuis la semaine dernière.",
        },
        {
          icon: 'bell-ring',
          title: 'Des alertes là où vous êtes',
          body: "E-mail, Slack ou webhook, avec la première erreur et la région d'où elle vient.",
        },
        {
          icon: 'users',
          title: 'Des visites sans cookies',
          body: 'Pages, sources et pays, comptés sans cookies ni bandeau.',
        },
        {
          icon: 'globe',
          title: 'Une page de statut par site',
          body: 'Une page publique pour vos clients, sur votre propre domaine, mise à jour toute seule.',
        },
        {
          icon: 'file-text',
          title: 'Des rapports mensuels',
          body: 'Un PDF par client avec disponibilité, vitesse et visites, envoyé le premier du mois.',
        },
      ],
    },
    alerts: {
      eyebrow: 'Alertes',
      title: 'Soyez prévenu avant',
      titleHighlight: 'votre client',
      body: "Quand un site ne répond plus, Flightdeck vérifie à nouveau depuis deux autres régions. L'alerte ne part que si elles sont d'accord, avec l'erreur, la région et un lien vers la vérification.",
      points: [
        'Confirmé depuis trois régions',
        'Heures de silence pour chacun',
        'Une seconde alerte une fois réparé',
      ],
      items: [
        {
          title: 'api.northwind.io est hors ligne',
          detail: '502 Bad Gateway · Francfort, Londres, Virginie',
          time: '09:41',
        },
        {
          title: 'shop.northwind.io est lent',
          detail: 'LCP 3,8 s sur /checkout · avant 1,9 s',
          time: '09:12',
        },
        {
          title: 'api.northwind.io est de retour',
          detail: 'Hors ligne pendant 4 minutes',
          time: '09:45',
        },
      ],
    },
    steps: {
      eyebrow: 'Comment ça marche',
      title: 'Prêt en cinq minutes',
      items: [
        {
          title: 'Ajoutez votre site',
          body: "Collez l'adresse. Flightdeck commence à le vérifier aussitôt.",
        },
        {
          title: 'Ajoutez une ligne',
          body: 'Le script pour les Web Vitals et les visites pèse 1 ko, sans cookies.',
        },
        {
          title: 'Choisissez vos alertes',
          body: 'Décidez qui est prévenu de quoi, et où : e-mail, Slack ou webhook.',
        },
      ],
    },
    numbers: {
      eyebrow: 'En chiffres',
      title: 'Le web vérifié, jour et nuit',
      items: [
        {
          value: '12',
          label: 'régions',
        },
        {
          value: '2,880',
          label: 'vérifications par jour et par site',
        },
        {
          value: '1 kB',
          label: 'de script, sans cookies',
        },
        {
          value: '30 s',
          label: 'entre deux vérifications',
        },
      ],
    },
    pricing: {
      eyebrow: 'Tarifs',
      title: 'Commencez gratuitement, évoluez au besoin',
      lead: "Chaque formule comprend les vérifications et les alertes. Payez au mois ou à l'année, et résiliez quand vous voulez.",
      compare: 'Comparer les formules',
    },
    quotes: {
      eyebrow: "Ce qu'on en dit",
      title: "Des studios et des boutiques l'utilisent chaque jour",
      items: [
        {
          quote: 'Nous avions trois outils de surveillance et un tableur. Maintenant nous avons une page par client, et les clients la lisent eux-mêmes.',
          name: 'Mara Jensen',
          role: 'Responsable de studio, Fernhill',
        },
        {
          quote: 'Les Web Vitals par page nous ont montré le gabarit qui ralentissait toute la boutique. Corrigé en un après-midi.',
          name: 'Tom Okafor',
          role: 'Développeur, Peakline',
        },
        {
          quote: "La page de statut a répondu à nos clients avant qu'ils nous écrivent. Rien que pour ça, la formule est rentable.",
          name: 'Lina Berg',
          role: 'Fondatrice, Harbour',
        },
      ],
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Questions et réponses',
      items: [
        {
          question: 'Y a-t-il une formule gratuite ?',
          answer: 'Oui. Starter est gratuit pour un site, avec une vérification toutes les cinq minutes et des alertes par e-mail.',
        },
        {
          question: 'Faut-il un bandeau cookies pour compter les visites ?',
          answer: 'Non. Flightdeck compte les visites sans cookies et sans rien enregistrer dans le navigateur.',
        },
        {
          question: 'Puis-je résilier à tout moment ?',
          answer: 'Oui. La résiliation arrête le prochain paiement, et vos sites passent sur Starter.',
        },
        {
          question: 'Où sont conservées mes données ?',
          answer: "Dans l'UE, sur des serveurs à Francfort et à Amsterdam.",
        },
      ],
    },
    closing: {
      eyebrow: "Commencez aujourd'hui",
      title: 'Vos sites surveillés pendant que vous dormez',
      lead: 'Gratuit pour un site. Prêt en cinq minutes.',
      primary: 'Commencer gratuitement',
      secondary: 'Lire la documentation',
    },
  },

  /** The pictures in the features' cards (saas/Bento.astro). */
  bento: {
    topPages: 'Pages les plus vues cette semaine',
    visitors: 'Visiteurs',
    statusAll: 'Tout fonctionne',
    parts: ['Site web', 'API', 'Paiement'],
    alertDown: 'api.northwind.io ne répond plus',
    alertDetail: 'Pas de réponse après 10 s, depuis Francfort et Ashburn',
    alertUp: 'api.northwind.io répond de nouveau après 4 min',
    alertNow: 'maintenant',
    reportTitle: 'Northwind, novembre',
    reportRows: ['Disponibilité', 'LCP, médiane', 'Visiteurs'],
  },

  plans: {
    flag: 'Le plus choisi',
    perMonth: 'par mois',
    perYear: 'par an',
    free: 'pour toujours',
    items: [
      {
        name: 'Starter',
        lead: 'Pour un site et un projet perso.',
        cta: 'Commencer gratuitement',
        monthly: '€0',
        yearly: '€0',
        features: ['1 site', 'Vérification toutes les 5 minutes', 'Alertes par e-mail', "7 jours d'historique"],
      },
      {
        name: 'Team',
        lead: 'Pour un studio avec quelques sites clients.',
        cta: 'Essayer Team 14 jours',
        monthly: '€19',
        yearly: '€190',
        features: [
          '10 sites',
          'Vérification toutes les 30 secondes',
          'Alertes Slack et e-mail',
          'Web Vitals et visites',
          'Une page de statut par site',
          "1 an d'historique",
        ],
      },
      {
        name: 'Agency',
        lead: 'Pour les agences qui gèrent beaucoup de sites.',
        cta: 'Me contacter',
        monthly: '€59',
        yearly: '€590',
        features: [
          '50 sites',
          "Tout ce qu'offre Team",
          'Pages de statut sur votre domaine',
          'Rapports pour les clients',
          'Membres illimités',
        ],
      },
    ],
  },

  pricingPage: {
    badge: 'Tarifs',
    line1: 'Des formules simples,',
    line2: 'sans surprises',
    lead: "Commencez gratuitement avec un site. Chaque formule comprend les vérifications et les alertes ; payez au mois ou à l'année et résiliez quand vous voulez.",
    billing: 'Facturation',
    monthly: 'Mensuel',
    yearly: 'Annuel',
    yearlyNote: '2 mois offerts',
    closing: {
      eyebrow: 'Pas encore sûr ?',
      title: 'Essayez Team gratuitement pendant 14 jours',
      lead: 'Sans carte bancaire. À la fin, choisissez une formule ou restez sur Starter.',
      primary: "Commencer l'essai",
      secondary: 'Poser une question',
    },
    compare: {
      eyebrow: 'Comparer',
      title: 'Ce que comprend chaque formule',
      feature: 'Fonctionnalité',
      included: 'Inclus',
      notIncluded: 'Non inclus',
      rows: [
        {
          label: 'Sites',
          starter: '1',
          team: '10',
          agency: '50',
        },
        {
          label: 'Délai entre deux vérifications',
          starter: '5 minutes',
          team: '30 secondes',
          agency: '30 secondes',
        },
        {
          label: 'Régions',
          starter: '3',
          team: '12',
          agency: '12',
        },
        {
          label: 'Alertes par e-mail',
          starter: '+',
          team: '+',
          agency: '+',
        },
        {
          label: 'Slack et webhooks',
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
          label: 'Visites sans cookies',
          starter: '-',
          team: '+',
          agency: '+',
        },
        {
          label: 'Pages de statut',
          starter: '-',
          team: '1 par site',
          agency: '1 par site',
        },
        {
          label: 'Pages de statut sur votre domaine',
          starter: '-',
          team: '-',
          agency: '+',
        },
        {
          label: 'Rapports mensuels pour les clients',
          starter: '-',
          team: '-',
          agency: '+',
        },
        {
          label: 'Historique',
          starter: '7 jours',
          team: '1 an',
          agency: '2 ans',
        },
        {
          label: "Membres de l'équipe",
          starter: '1',
          team: '5',
          agency: 'Illimités',
        },
      ],
    },
  },

  closingContact: {
    eyebrow: 'Discutons',
    title: 'Parlons de ce dont vous avez besoin',
    lead: 'Le premier entretien est gratuit et informatif, sans engagement. Et de la première conversation à la livraison finale, vous traitez avec moi.',
    primary: 'Envoyer un message',
    secondary: 'Voir les projets',
    blog: 'Lire le blog',
  },
  portfolio: {
    hero: {
      badge: 'Disponible pour de nouveaux projets',
      role: 'Designer & développeur web',
      lead: "Je conçois et réalise des sites web rapides et accessibles avec Astro, du premier croquis jusqu'à la mise en ligne.",
      primary: 'Voir mes réalisations',
      secondary: 'Me contacter',
    },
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
      eyebrow: 'Ce que je fais',
      title: 'Concevoir, développer, optimiser',
      lead: 'Chaque projet comprend les trois services.',
      learnMore: 'En savoir plus',
      items: [
        {
          icon: 'layout',
          title: 'Design web',
          body: 'Des interfaces qui vont de soi. Des mises en page pensées pour votre contenu, votre marque et la façon dont on lit sur un écran.',
        },
        {
          icon: 'code',
          title: 'Développement web',
          body: 'Des sites faits pour durer. Astro, Tailwind et une architecture propre : rapides dès le premier jour, faciles à maintenir au 500e jour.',
        },
        {
          icon: 'trending-up',
          title: 'Optimisation web',
          body: 'SEO, Core Web Vitals et accessibilité, intégrés dès le premier jour pour que votre site soit bien classé, se charge bien et fonctionne pour chaque visiteur.',
        },
      ],
    },
    workWithMe: {
      eyebrow: 'Travaillons ensemble',
      title: 'Construisons votre site web',
      lead: 'Ce que vous obtenez quand nous travaillons ensemble.',
      cta: 'Lire ma page de services',
      items: [
        {
          icon: 'palette',
          title: 'Un design sur mesure',
          body: 'Conçu autour de votre activité, de votre contenu et de vos clients.',
        },
        {
          icon: 'zap',
          title: 'Un site ultrarapide',
          body: "Des pages qui s'ouvrent instantanément, sur tous les téléphones et toutes les connexions.",
        },
        {
          icon: 'search',
          title: "Trouvé par Google et l'IA",
          body: 'Chaque page est construite pour que les moteurs de recherche et les assistants IA la lisent correctement et que vos clients vous trouvent.',
        },
        {
          icon: 'shield-check',
          title: 'Zéro maintenance',
          body: 'Tenu à jour et sécurisé grâce au forfait de maintenance, pour que vous puissiez vous concentrer sur votre activité.',
        },
      ],
    },
    work: {
      eyebrow: 'Sélection de travaux',
      title: "Projets que j'ai réalisés",
      all: 'Voir tous les projets',
    },
    quotes: {
      eyebrow: 'Témoignages',
      title: "Ce qu'en disent les clients",
      items: [
        {
          quote:
            'Le nouveau site a été lancé dans les délais et a atteint tous les objectifs que nous avions fixés. Les performances se sont nettement améliorées : les temps de chargement ont baissé et les retours de nos clients ont été très largement positifs.',
          name: 'Alex Morgan',
          role: 'Fondateur, Bright Studio',
          label: 'Bright Studio',
        },
        {
          quote:
            'Simple, de la première conversation à la livraison finale. Les bonnes questions ont été posées, nous avons été tenus informés tout au long du projet, et le résultat a dépassé ce que nous imaginions. Je le recommande sans hésiter.',
          name: 'Sarah Chen',
          role: 'PDG, Luma Agency',
          label: 'Luma Agency',
        },
      ],
    },
    about: {
      eyebrow: 'À propos de moi',
      title: 'Designer, développeur',
      titleHighlight: 'et blogueur.',
      body: "Seize ans d'expérience concrète, basé à Amsterdam et disponible pour des clients du monde entier. Je travaille avec Astro parce qu'il correspond à ma vision du web : léger, réfléchi et fait pour durer.",
      body2: 'Sur le blog, je partage les idées et les choix qui façonnent mon travail.',
      more: 'En savoir plus sur moi',
      statsIntro: 'Quelques mots sur moi.',
      years: '16',
      yearsLabel: "ans d'expérience",
      astro: 'Je construis avec Astro',
      worldwide: 'Je travaille dans le monde entier',
      basedIn: 'Basé à Amsterdam',
    },
    posts: {
      eyebrow: 'Du blog',
      title: 'À la une',
      all: 'Voir tous les articles',
    },
  },
  projectsPage: {
    readMore: 'Voir le projet',
    /** The gallery in a project's split hero (site/ProjectCarousel.astro). */
    gallery: {
      roledescription: 'galerie',
      slide: 'image',
      position: '{n} sur {total}',
      previous: 'Image précédente',
      next: 'Image suivante',
      choose: 'Choisir une image',
      goTo: "Aller à l'image {n}",
      label: '{title} : images',
    },
    title: 'Projets',
    description:
      'Une sélection de réalisations : sites web, outils et projets open source créés par Astro Flightdeck.',
    heroBadge: 'Sélection de travaux',
    heroDescription: 'Les travaux dont je suis le plus fier.',
    tags: 'Projets par thème',
    pageTitle: 'Projets — Page {page}',
    pageDescription:
      "Page {page} sur {total} — une sélection de réalisations, d'outils et de projets open source d'Astro Flightdeck.",
    pageBadge: 'Page {page} sur {total}',
    pagination: 'Plus de pages de projets',
    tagTitle: '#{tag} — Projets',
    tagDescription: 'Projets avec le tag « {tag} ».',
    tagBadge: 'Tag',
    tagCountOne: '{count} projet avec le tag « {tag} ».',
    tagCountOther: '{count} projets avec le tag « {tag} ».',
    tagBackToAll: 'Retour à tous les projets',
    empty: 'Aucun projet trouvé.',
    back: 'Retour aux projets',
    more: 'Autres projets',
    allProjects: 'Tous les projets',
    facts: 'À propos du projet',
    client: 'Client',
    category: 'Catégorie',
    year: 'Année',
    services: 'Services',
    visit: 'Visiter le site',
    code: 'Voir le code',
    cta: {
      badge: 'Discutons',
      heading: 'Parlons de ce dont vous avez besoin',
      lead: 'Chaque site que je réalise est un design sur mesure, fait avec le soin que vous voyez ici. Dites-moi ce que vous avez en tête.',
      primary: 'Envoyer un message',
      secondary: 'En savoir plus sur moi',
    },
    closing: {
      heading: 'Un projet en tête ?',
      lead: "Qu'il s'agisse d'un nouveau projet ou de quelque chose qui a besoin d'un regard neuf, j'aimerais en entendre parler.",
    },
    categories: {
      all: 'Tous',
      website: 'Site web',
      product: 'Produit',
      'open-source': 'Open source',
    },
  },
  /** The floating bar under a post (components/blog/ShareBar.astro). */
  shareBar: {
    label: 'Partager cet article',
    share: 'Partager',
    copy: 'Copier le lien',
    copied: 'Le lien a été copié.',
    shareOn: 'Partager sur {network}',
  },
  blogPage: {
    readMore: 'Lire l\'article',
    description:
      "Le blog d'Astro Flightdeck : des guides pratiques pour installer, configurer et construire avec le thème.",
    heroBadge: 'Tous les articles',
    heroDescription:
      "Tout ce qu'il faut savoir sur Astro Flightdeck, expliqué dans des guides pratiques.",
    featured: 'À la une',
    allPosts: 'Tous les articles',
    newestPosts: 'Articles les plus récents',
    pageTitle: 'Blog — Page {page}',
    pageDescription:
      'Page {page} sur {total} — des guides pratiques pour installer, configurer et construire avec Astro Flightdeck.',
    pageBadge: 'Page {page} sur {total}',
    pagination: "Plus de pages d'articles",
    tags: 'Articles par thème',
    tagTitle: '#{tag} — Blog',
    tagDescription: 'Articles avec le tag « {tag} ».',
    tagBadge: 'Tag',
    tagCountOne: '{count} article avec le tag « {tag} ».',
    tagCountOther: '{count} articles avec le tag « {tag} ».',
    tagBackToAll: 'Retour à tous les articles',
    empty: 'Aucun article trouvé.',
    toc: 'Sur cette page',
    cta: {
      badge: 'Démarrer',
      heading: 'Prêt à construire ?',
      lead: 'Clonez Astro Flightdeck, choisissez une couleur et lancez votre prochain projet en quelques minutes.',
      button: 'Commencer',
    },
    categories: {
      all: 'Tous',
      product: 'Produit',
      engineering: 'Ingénierie',
      writing: 'Rédaction',
    },
  },
  about: {
    title: 'À propos de moi',
    description: "Qui je suis, comment je travaille et les outils que j'utilise.",
    hero: {
      badge: 'À propos de moi',
      lead: 'Je conçois et réalise des sites web pour des petites entreprises et des indépendants, depuis Amsterdam, pour des clients partout.',
    },
    who: {
      eyebrow: 'Qui je suis',
      title: 'Seize ans à construire pour le web',
      body: [
        "Je conçois et réalise des sites web depuis seize ans. Aujourd'hui, je les construis avec Astro, Tailwind CSS et TypeScript, les outils avec lesquels ce site est fait.",
        "Je travaille seul : vous parlez donc à la personne qui fait le travail, de la première conversation jusqu'à la mise en ligne de votre site.",
        'Je suis basé à Amsterdam et je travaille avec des clients du monde entier, par email, téléphone et visio.',
      ],
    },
    how: {
      eyebrow: 'Comment je travaille',
      title: 'Ce que chaque site que je réalise obtient',
      items: [
        {
          icon: 'zap',
          title: 'Des pages rapides',
          body: "Les pages se chargent vite sur tous les téléphones et toutes les connexions. Je n'ajoute de scripts que si une page en a besoin, et je vérifie chaque site avec Lighthouse.",
        },
        {
          icon: 'users',
          title: 'Fait pour tout le monde',
          body: "Un texte lisible, des boutons faciles à atteindre et des pages qui fonctionnent au clavier ou avec un lecteur d'écran.",
        },
        {
          icon: 'wrench',
          title: 'Facile à entretenir',
          body: 'Un code propre sur Astro 7 et Tailwind CSS 4, pour que le site soit facile à modifier et à tenir à jour.',
        },
      ],
    },
    tools: {
      eyebrow: "Les outils que j'utilise",
      title: 'Les outils derrière mon travail',
    },
  },
  contact: {
    hero: {
      badge: 'Démarrer un projet',
      title: 'Parlez-moi de votre nouveau projet',
      description:
        "J'aimerais avoir de vos nouvelles. Envoyez un message avec le formulaire ci-dessous, ou contactez-moi par l'un des autres canaux.",
    },
    form: {
      title: 'Détails du projet',
      submit: 'Envoyer le message',
      success: 'Merci, votre message est en route. Je vous réponds sous un jour ouvré.',
      nameLabel: 'Votre nom',
      emailLabel: 'Adresse e-mail',
      namePlaceholder: 'Marie Dupont',
      emailPlaceholder: 'claire@exemple.fr',
      subjectPlaceholder: 'Un nouveau site web',
      messagePlaceholder: 'Parlez-moi de votre projet…',
    },
    map: {
      ariaLabel: "Carte indiquant l'emplacement de {name}",
      placeholderTitle: 'Où nous trouver',
    },
    other: {
      title: 'Autres canaux',
      lead: 'Vous préférez un contact direct ? Choisissez ce qui vous convient le mieux.',
      email: 'E-mail',
      emailNote: 'Écrivez-moi',
      socialNote: 'Suivez-moi',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
  },
  // The search page's line and its field: the whole site, not only articles.
  search: {
    description: 'Recherchez sur ce site.',
    placeholder: 'Rechercher sur ce site…',
    topicsBadge: 'Sujets',
    topicsTitle: 'Parcourir par sujet',
    topicsLead: 'De quoi parlent les articles et les projets.',
    filterLabel: 'Afficher',
    filterAll: 'Tout',
    filterPosts: 'Articles',
    filterProjects: 'Projets',
    filterPages: 'Pages',
    typePost: 'Article',
    typeProject: 'Projet',
    typePage: 'Page',
  },
};

export default fr;
