/**
 * Site copy — Spanish. A translation of en.ts: same keys, in the same order.
 * Missing keys fall back to English.
 */
import type { SiteStrings } from './en';

const es: SiteStrings = {
  site: {
    tagline: 'Changelogs y roadmaps para equipos de software',
  },
  meta: {
    portfolio: {
      title: 'Tema gratuito y de código abierto para Astro 7',
      description:
        'Un tema de inicio para Astro 7, gratuito y ultrarrápido, para construir cualquier cosa.',
    },
    newsletter: {
      title: 'Confirma tu suscripción',
      description: 'Confirma que quieres recibir los nuevos artículos por email.',
    },
    contact: {
      title: 'Contacto',
      description: '¿Empiezas algo nuevo? Cuéntame tu proyecto y te respondo en un día laborable.',
    },
    home: {
      title: 'Disponibilidad, velocidad y visitas de tus sitios',
      description: 'Flightdeck revisa tus sitios cada 30 segundos, mide lo rápidos que resultan para los visitantes reales y te avisa en cuanto algo falla.',
    },
    pricing: {
      title: 'Precios',
      description: 'Empieza gratis con un sitio. Todos los planes incluyen comprobaciones y alertas; paga por mes o por año.',
    },
  },
  announcement: {
    label: 'Anuncio',
    first: {
      tag: 'Nuevo',
      title: 'Flightdeck 2.0',
      text: 'Alertas en Slack y una página de estado para cada sitio.',
    },
    docs: {
      title: 'Docs',
      text: 'Configura tu primer sitio en cinco minutos.',
    },
  },
  nav: {
    docs: 'Documentación',
    about: 'Sobre mí',
    navigate: 'Navegar',
    getInTouch: 'Contáctame',
    projects: 'Proyectos',
    services: 'Servicios',
    github: 'Astro Flightdeck en GitHub',
    features: 'Funciones',
    pricing: 'Precios',
    startFree: 'Empieza gratis',
  },
  footer: {
    /** The colour switch (site/ColorSwitch.astro). */
    colour: 'Color',
    colours: { blue: 'Azul', violet: 'Violeta', emerald: 'Esmeralda' },
    backToTop: 'Volver arriba',
    creditWith: 'Hecho con',
    creditBy: 'de',
    work: 'Trabajo',
    more: 'Más',
    theme: 'El tema',
    license: 'Licencia',
    product: 'Producto',
  },
  form: {
    tooMany: 'Demasiados intentos desde tu conexión. Inténtalo de nuevo en un minuto.',
    confirmSent:
      'Ya casi está: revisa tu bandeja de entrada y haz clic en el enlace del email para confirmar.',
  },
  contactMail: {
    subject: 'Mensaje de {name} a través de {site}',
    via: 'Enviado con el formulario de contacto de {site}. Responde a este email para contestar.',
  },
  newsletterMail: {
    subject: 'Confirma tu suscripción a {site}',
    intro: 'Confirma que quieres recibir un email de {site} cuando se publique un artículo nuevo.',
    button: 'Confirmar mi suscripción',
    ignore: '¿No lo has pedido? Ignora este email: no se añadirá tu dirección.',
  },
  newsletterPage: {
    eyebrow: 'Newsletter',
    title: 'Confirma tu suscripción',
    text: 'Pulsa el botón para confirmar que quieres recibir los nuevos artículos por email.',
    button: 'Confirmar',
    done: 'Suscripción confirmada',
    doneText: 'Gracias. Recibirás un email cuando se publique un artículo nuevo.',
    expired:
      'Este enlace ha caducado o no es válido. Suscríbete de nuevo en el pie de cualquier página para recibir un enlace nuevo.',
    failed: 'Algo ha salido mal. Inténtalo de nuevo más tarde.',
    busy: 'Demasiados intentos desde tu conexión. Inténtalo de nuevo en un minuto.',
    back: 'Ir al blog',
  },
  privacy: {
    badge: 'Privacidad',
    title: 'Privacidad',
    description: 'Qué hace este sitio con tus datos personales, y tus derechos.',
    lead: 'Qué recoge este sitio, por qué y qué ocurre con ello.',
    updated: 'Última actualización: {date}',
    link: 'Privacidad',
  },
  comments: {
    title: 'Comentarios',
    requiresJs: 'Los comentarios necesitan JavaScript para cargarse.',
    loadError: 'No se pudieron cargar los comentarios. Inténtalo de nuevo más tarde.',
  },
  home: {
    footerTagline: 'Disponibilidad, velocidad y visitas de todos los sitios que cuidas, en una sola página.',
    hero: {
      badge: 'Nuevo: alertas en Slack',
      line1: 'Sabe que tus sitios están',
      line2: 'activos, rápidos y visibles',
      lead: 'Flightdeck revisa tus sitios cada 30 segundos, mide lo rápidos que resultan para los visitantes reales y te avisa en cuanto algo falla.',
      primary: 'Empieza gratis',
      secondary: 'Cómo funciona',
      note: 'Gratis para un sitio. Sin tarjeta.',
    },
    mock: {
      label: 'El panel de Flightdeck',
      sub: '4 sitios · revisados cada 30 segundos desde 12 regiones',
      d30: '30 días',
      d7: '7 días',
      h24: '24 horas',
      uptime: 'Disponibilidad, 30 días',
      response: 'Tiempo de respuesta',
      visitors: 'Visitas',
      vitals: 'Web Vitals',
      passing: 'Aprobado',
      chartVisitors: 'Visitas',
      chartResponse: 'Tiempo de respuesta por día',
    },
    logos: {
      title: 'Lo usan equipos de',
      names: ['Northwind', 'Lumora', 'Peakline', 'Fernhill', 'Harbour', 'Quanta'],
    },
    features: {
      eyebrow: 'Funciones',
      title: 'Todo sobre tus sitios, en una página',
      lead: 'Disponibilidad, velocidad y visitas solían ser tres herramientas. Flightdeck las pone una al lado de otra, por sitio y por cliente.',
      items: [
        {
          icon: 'activity',
          title: 'Disponibilidad cada 30 segundos',
          body: 'Comprobaciones desde doce regiones, para que una red lenta nunca te despierte de noche.',
        },
        {
          icon: 'gauge',
          title: 'Core Web Vitals',
          body: 'LCP, INP y CLS de visitantes reales, por página, con el cambio desde la semana pasada.',
        },
        {
          icon: 'bell-ring',
          title: 'Alertas donde estés',
          body: 'Correo, Slack o un webhook, con el primer error y la región de la que vino.',
        },
        {
          icon: 'users',
          title: 'Visitas sin cookies',
          body: 'Páginas, fuentes y países, contados sin cookies ni banner.',
        },
        {
          icon: 'globe',
          title: 'Una página de estado por sitio',
          body: 'Una página pública para tus clientes, en tu propio dominio, que se actualiza sola.',
        },
        {
          icon: 'file-text',
          title: 'Informes mensuales',
          body: 'Un PDF por cliente con disponibilidad, velocidad y visitas, enviado el día uno de cada mes.',
        },
      ],
    },
    alerts: {
      eyebrow: 'Alertas',
      title: 'Entérate antes',
      titleHighlight: 'que tu cliente',
      body: 'Cuando un sitio deja de responder, Flightdeck vuelve a comprobarlo desde otras dos regiones. Solo cuando coinciden envía la alerta, con el error, la región y un enlace a la comprobación.',
      points: [
        'Confirmado desde tres regiones',
        'Horas de silencio por persona',
        'Una segunda alerta cuando se arregla',
      ],
      items: [
        {
          title: 'api.northwind.io está caído',
          detail: '502 Bad Gateway · Fráncfort, Londres, Virginia',
          time: '09:41',
        },
        {
          title: 'shop.northwind.io va lento',
          detail: 'LCP 3,8 s en /checkout · antes 1,9 s',
          time: '09:12',
        },
        {
          title: 'api.northwind.io vuelve a funcionar',
          detail: 'Caído durante 4 minutos',
          time: '09:45',
        },
      ],
    },
    steps: {
      eyebrow: 'Cómo funciona',
      title: 'Listo en cinco minutos',
      items: [
        {
          title: 'Añade tu sitio',
          body: 'Pega la dirección. Flightdeck empieza a revisarlo al instante.',
        },
        {
          title: 'Añade una línea',
          body: 'El script para Web Vitals y visitas pesa 1 kB, sin cookies.',
        },
        {
          title: 'Elige tus alertas',
          body: 'Decide quién se entera de qué, y dónde: correo, Slack o un webhook.',
        },
      ],
    },
    numbers: {
      eyebrow: 'En cifras',
      title: 'Revisando la web, a todas horas',
      items: [
        {
          value: '12',
          label: 'regiones',
        },
        {
          value: '2,880',
          label: 'comprobaciones al día por sitio',
        },
        {
          value: '1 kB',
          label: 'de script, sin cookies',
        },
        {
          value: '30 s',
          label: 'entre comprobaciones',
        },
      ],
    },
    pricing: {
      eyebrow: 'Precios',
      title: 'Empieza gratis, crece cuando lo necesites',
      lead: 'Todos los planes incluyen comprobaciones y alertas. Paga por mes o por año y cancela cuando quieras.',
      compare: 'Compara los planes',
    },
    quotes: {
      eyebrow: 'Lo que dicen',
      title: 'Estudios y tiendas lo usan cada día',
      items: [
        {
          quote: 'Teníamos tres herramientas de monitorización y una hoja de cálculo. Ahora tenemos una página por cliente, y los clientes la leen ellos mismos.',
          name: 'Mara Jensen',
          role: 'Responsable de estudio, Fernhill',
        },
        {
          quote: 'Los Web Vitals por página nos mostraron la plantilla que hacía lenta toda la tienda. Arreglado en una tarde.',
          name: 'Tom Okafor',
          role: 'Desarrollador, Peakline',
        },
        {
          quote: 'La página de estado respondió a nuestros clientes antes de que nos escribieran. Solo eso ya paga el plan.',
          name: 'Lina Berg',
          role: 'Fundadora, Harbour',
        },
      ],
    },
    faq: {
      eyebrow: 'Preguntas',
      title: 'Preguntas y respuestas',
      items: [
        {
          question: '¿Hay un plan gratuito?',
          answer: 'Sí. Starter es gratis para un sitio, con comprobaciones cada cinco minutos y alertas por correo.',
        },
        {
          question: '¿Necesito un banner de cookies para contar visitas?',
          answer: 'No. Flightdeck cuenta las visitas sin cookies y sin guardar nada en el navegador.',
        },
        {
          question: '¿Puedo cancelar cuando quiera?',
          answer: 'Sí. Al cancelar se detiene el siguiente pago y tus sitios pasan a Starter.',
        },
        {
          question: '¿Dónde se guardan mis datos?',
          answer: 'En la UE, en servidores de Fráncfort y Ámsterdam.',
        },
      ],
    },
    closing: {
      eyebrow: 'Empieza hoy',
      title: 'Tus sitios, vigilados mientras duermes',
      lead: 'Gratis para un sitio. Listo en cinco minutos.',
      primary: 'Empieza gratis',
      secondary: 'Lee la documentación',
    },
  },

  /** The pictures in the features' cards (saas/Bento.astro). */
  bento: {
    topPages: 'Páginas más vistas esta semana',
    visitors: 'Visitas',
    statusAll: 'Todo funciona',
    parts: ['Sitio web', 'API', 'Pago'],
    alertDown: 'api.northwind.io no responde',
    alertDetail: 'Sin respuesta tras 10 s, desde Fráncfort y Ashburn',
    alertUp: 'api.northwind.io vuelve a funcionar tras 4 min',
    alertNow: 'ahora',
    reportTitle: 'Northwind, noviembre',
    reportRows: ['Disponibilidad', 'LCP, mediana', 'Visitas'],
  },

  plans: {
    flag: 'El más elegido',
    perMonth: 'al mes',
    perYear: 'al año',
    free: 'para siempre',
    items: [
      {
        name: 'Starter',
        lead: 'Para un sitio y un proyecto personal.',
        cta: 'Empieza gratis',
        monthly: '€0',
        yearly: '€0',
        features: ['1 sitio', 'Comprobaciones cada 5 minutos', 'Alertas por correo', '7 días de historial'],
      },
      {
        name: 'Team',
        lead: 'Para un estudio con unos cuantos sitios de clientes.',
        cta: 'Prueba Team 14 días',
        monthly: '€19',
        yearly: '€190',
        features: [
          '10 sitios',
          'Comprobaciones cada 30 segundos',
          'Alertas por Slack y correo',
          'Web Vitals y visitas',
          'Una página de estado por sitio',
          '1 año de historial',
        ],
      },
      {
        name: 'Agency',
        lead: 'Para agencias que cuidan muchos sitios.',
        cta: 'Escríbeme',
        monthly: '€59',
        yearly: '€590',
        features: [
          '50 sitios',
          'Todo lo de Team',
          'Páginas de estado en tu propio dominio',
          'Informes para clientes',
          'Miembros ilimitados',
        ],
      },
    ],
  },

  pricingPage: {
    badge: 'Precios',
    line1: 'Planes sencillos,',
    line2: 'sin sorpresas',
    lead: 'Empieza gratis con un sitio. Todos los planes incluyen comprobaciones y alertas; paga por mes o por año y cancela cuando quieras.',
    billing: 'Facturación',
    monthly: 'Mensual',
    yearly: 'Anual',
    yearlyNote: '2 meses gratis',
    closing: {
      eyebrow: '¿Aún no lo tienes claro?',
      title: 'Prueba Team gratis 14 días',
      lead: 'Sin tarjeta. Al terminar, elige un plan o quédate en Starter.',
      primary: 'Empezar la prueba',
      secondary: 'Haz una pregunta',
    },
    compare: {
      eyebrow: 'Comparar',
      title: 'Qué incluye cada plan',
      feature: 'Función',
      included: 'Incluido',
      notIncluded: 'No incluido',
      rows: [
        {
          label: 'Sitios',
          starter: '1',
          team: '10',
          agency: '50',
        },
        {
          label: 'Tiempo entre comprobaciones',
          starter: '5 minutos',
          team: '30 segundos',
          agency: '30 segundos',
        },
        {
          label: 'Regiones',
          starter: '3',
          team: '12',
          agency: '12',
        },
        {
          label: 'Alertas por correo',
          starter: '+',
          team: '+',
          agency: '+',
        },
        {
          label: 'Slack y webhooks',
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
          label: 'Visitas sin cookies',
          starter: '-',
          team: '+',
          agency: '+',
        },
        {
          label: 'Páginas de estado',
          starter: '-',
          team: '1 por sitio',
          agency: '1 por sitio',
        },
        {
          label: 'Páginas de estado en tu dominio',
          starter: '-',
          team: '-',
          agency: '+',
        },
        {
          label: 'Informes mensuales para clientes',
          starter: '-',
          team: '-',
          agency: '+',
        },
        {
          label: 'Historial',
          starter: '7 días',
          team: '1 año',
          agency: '2 años',
        },
        {
          label: 'Miembros del equipo',
          starter: '1',
          team: '5',
          agency: 'Ilimitados',
        },
      ],
    },
  },

  closingContact: {
    eyebrow: 'Hablemos',
    title: 'Hablemos de lo que necesitas',
    lead: 'La primera charla es gratuita e informativa, sin compromiso. Y desde la primera conversación hasta la entrega final, trabajas conmigo.',
    primary: 'Enviar un mensaje',
    secondary: 'Ver los proyectos',
    blog: 'Leer el blog',
  },
  portfolio: {
    hero: {
      badge: 'Disponible para nuevos proyectos',
      role: 'Diseñador y desarrollador web',
      lead: 'Diseño y construyo sitios web rápidos y accesibles con Astro, desde el primer boceto hasta el día en que el sitio sale en línea.',
      primary: 'Ver mi trabajo',
      secondary: 'Contáctame',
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
      eyebrow: 'Lo que hago',
      title: 'Diseñar, construir, optimizar',
      lead: 'Cada proyecto incluye los tres servicios.',
      learnMore: 'Más información',
      items: [
        {
          icon: 'layout',
          title: 'Diseño web',
          body: 'Interfaces que se entienden solas. Diseños pensados para tu contenido, tu marca y la forma en que la gente lee en una pantalla.',
        },
        {
          icon: 'code',
          title: 'Desarrollo web',
          body: 'Sitios hechos para durar. Astro, Tailwind y una arquitectura limpia: rápidos el primer día, fáciles de mantener el día 500.',
        },
        {
          icon: 'trending-up',
          title: 'Optimización web',
          body: 'SEO, Core Web Vitals y accesibilidad, integrados desde el primer día para que tu sitio posicione, cargue bien y funcione para cada visitante.',
        },
      ],
    },
    workWithMe: {
      eyebrow: 'Trabaja conmigo',
      title: 'Construyamos tu sitio web',
      lead: 'Lo que obtienes cuando trabajamos juntos.',
      cta: 'Lee mi página de servicios',
      items: [
        {
          icon: 'palette',
          title: 'Diseño a medida',
          body: 'Diseñado en torno a tu negocio, tu contenido y tus clientes.',
        },
        {
          icon: 'zap',
          title: 'Un sitio web rapidísimo',
          body: 'Páginas que se abren al instante, en cualquier teléfono y con cualquier conexión.',
        },
        {
          icon: 'search',
          title: 'Encontrado por Google y la IA',
          body: 'Cada página está construida para que los buscadores y los asistentes de IA la lean bien y tus clientes te encuentren.',
        },
        {
          icon: 'shield-check',
          title: 'Cero mantenimiento',
          body: 'Actualizado y seguro con el plan de mantenimiento, para que te centres en tu negocio.',
        },
      ],
    },
    work: {
      eyebrow: 'Trabajos seleccionados',
      title: 'Proyectos que he hecho',
      all: 'Ver todos los proyectos',
    },
    quotes: {
      eyebrow: 'Testimonios',
      title: 'Lo que dicen los clientes',
      items: [
        {
          quote:
            'El nuevo sitio se lanzó a tiempo y cumplió todos los objetivos que nos habíamos marcado. El rendimiento mejoró enormemente: los tiempos de carga bajaron y la respuesta de nuestros clientes ha sido abrumadoramente positiva.',
          name: 'Alex Morgan',
          role: 'Fundador, Bright Studio',
          label: 'Bright Studio',
        },
        {
          quote:
            'Sencillo desde la primera conversación hasta la entrega final. Se hicieron las preguntas adecuadas, nos mantuvieron informados en todo momento y el resultado superó lo que imaginábamos. Lo recomendaría sin dudarlo.',
          name: 'Sarah Chen',
          role: 'CEO, Luma Agency',
          label: 'Luma Agency',
        },
      ],
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Diseñador, desarrollador',
      titleHighlight: 'y bloguero.',
      body: 'Dieciséis años de experiencia práctica, con base en Ámsterdam y disponible para clientes de todo el mundo. Construyo con Astro porque encaja con mi forma de entender la web: ligera, con propósito y hecha para durar.',
      body2: 'En el blog comparto las ideas y decisiones que dan forma a mi trabajo.',
      more: 'Más sobre mí',
      statsIntro: 'Algunas cosas sobre mí.',
      years: '16',
      yearsLabel: 'años de experiencia',
      astro: 'Construyo con Astro',
      worldwide: 'Trabajo en todo el mundo',
      basedIn: 'Con base en Ámsterdam',
    },
    posts: {
      eyebrow: 'Del blog',
      title: 'Destacados',
      all: 'Ver todas las entradas',
    },
  },
  projectsPage: {
    readMore: 'Ver el proyecto',
    /** The gallery in a project's split hero (site/ProjectCarousel.astro). */
    gallery: {
      roledescription: 'galería',
      slide: 'imagen',
      position: '{n} de {total}',
      previous: 'Imagen anterior',
      next: 'Imagen siguiente',
      choose: 'Elige una imagen',
      goTo: 'Ir a la imagen {n}',
      label: '{title}: imágenes',
    },
    title: 'Proyectos',
    description:
      'Trabajo seleccionado: sitios web, herramientas y proyectos de código abierto hechos por Astro Flightdeck.',
    heroBadge: 'Trabajos seleccionados',
    heroDescription: 'Los trabajos de los que más orgulloso estoy.',
    tags: 'Proyectos por tema',
    pageTitle: 'Proyectos — Página {page}',
    pageDescription:
      'Página {page} de {total} — trabajo seleccionado, herramientas y proyectos de código abierto de Astro Flightdeck.',
    pageBadge: 'Página {page} de {total}',
    pagination: 'Más páginas de proyectos',
    tagTitle: '#{tag} — Proyectos',
    tagDescription: 'Proyectos con la etiqueta «{tag}».',
    tagBadge: 'Etiqueta',
    tagCountOne: '{count} proyecto con la etiqueta «{tag}».',
    tagCountOther: '{count} proyectos con la etiqueta «{tag}».',
    tagBackToAll: 'Volver a todos los proyectos',
    empty: 'No se encontraron proyectos.',
    back: 'Volver a Proyectos',
    more: 'Más proyectos',
    allProjects: 'Todos los proyectos',
    facts: 'Sobre el proyecto',
    client: 'Cliente',
    category: 'Categoría',
    year: 'Año',
    services: 'Servicios',
    visit: 'Visitar el sitio',
    code: 'Ver el código',
    cta: {
      badge: 'Hablemos',
      heading: 'Hablemos de lo que necesitas',
      lead: 'Cada sitio que construyo es un diseño a medida, hecho con el cuidado que ves aquí. Cuéntame lo que tienes en mente.',
      primary: 'Enviar un mensaje',
      secondary: 'Más sobre mí',
    },
    closing: {
      heading: '¿Tienes un proyecto en mente?',
      lead: 'Tanto si es un proyecto nuevo como algo que necesita una mirada fresca, me encantará escucharte.',
    },
    categories: {
      all: 'Todos',
      website: 'Sitio web',
      product: 'Producto',
      'open-source': 'Código abierto',
    },
  },
  /** The floating bar under a post (components/blog/ShareBar.astro). */
  shareBar: {
    label: 'Compartir esta entrada',
    share: 'Compartir',
    copy: 'Copiar el enlace',
    copied: 'Se ha copiado el enlace.',
    shareOn: 'Compartir en {network}',
  },
  blogPage: {
    readMore: 'Leer el artículo',
    description:
      'El blog de Astro Flightdeck: guías prácticas para instalar, configurar y construir con el tema.',
    heroBadge: 'Todos los artículos',
    heroDescription:
      'Todo lo que necesitas saber sobre Astro Flightdeck, explicado en guías prácticas.',
    featured: 'Destacados',
    allPosts: 'Todos los artículos',
    newestPosts: 'Entradas más recientes',
    pageTitle: 'Blog — Página {page}',
    pageDescription:
      'Página {page} de {total} — guías prácticas para instalar, configurar y construir con Astro Flightdeck.',
    pageBadge: 'Página {page} de {total}',
    pagination: 'Más páginas de entradas',
    tags: 'Entradas por tema',
    tagTitle: '#{tag} — Blog',
    tagDescription: 'Entradas con la etiqueta «{tag}».',
    tagBadge: 'Etiqueta',
    tagCountOne: '{count} entrada con la etiqueta «{tag}».',
    tagCountOther: '{count} entradas con la etiqueta «{tag}».',
    tagBackToAll: 'Volver a todas las entradas',
    empty: 'No se encontraron entradas.',
    toc: 'En esta página',
    cta: {
      badge: 'Primeros pasos',
      heading: '¿Listo para construir?',
      lead: 'Clona Astro Flightdeck, elige un color y lanza tu próximo proyecto en minutos.',
      button: 'Empezar',
    },
    categories: {
      all: 'Todos',
      product: 'Producto',
      engineering: 'Ingeniería',
      writing: 'Escritura',
    },
  },
  about: {
    title: 'Sobre mí',
    description: 'Quién soy, cómo trabajo y las herramientas que uso.',
    hero: {
      badge: 'Sobre mí',
      lead: 'Diseño y construyo sitios web para pequeñas empresas y profesionales independientes, desde Ámsterdam, para clientes de cualquier lugar.',
    },
    who: {
      eyebrow: 'Quién soy',
      title: 'Dieciséis años construyendo para la web',
      body: [
        'Llevo dieciséis años diseñando y construyendo sitios web. Hoy los construyo con Astro, Tailwind CSS y TypeScript, las herramientas con las que está hecho este sitio.',
        'Trabajo por mi cuenta, así que hablas con la persona que hace el trabajo, desde la primera conversación hasta el día en que tu sitio sale en línea.',
        'Tengo mi base en Ámsterdam y trabajo con clientes de todo el mundo, por email, teléfono y videollamada.',
      ],
    },
    how: {
      eyebrow: 'Cómo trabajo',
      title: 'Lo que tiene cada sitio que construyo',
      items: [
        {
          icon: 'zap',
          title: 'Páginas rápidas',
          body: 'Las páginas cargan rápido en cualquier teléfono y conexión. Dejo fuera los scripts salvo que una página los necesite, y reviso cada sitio con Lighthouse.',
        },
        {
          icon: 'users',
          title: 'Hecho para todos',
          body: 'Texto que se puede leer, botones que se pueden alcanzar y páginas que funcionan con teclado o con un lector de pantalla.',
        },
        {
          icon: 'wrench',
          title: 'Fácil de mantener',
          body: 'Código limpio sobre Astro 7 y Tailwind CSS 4, para que el sitio sea fácil de cambiar y de mantener al día.',
        },
      ],
    },
    tools: {
      eyebrow: 'Herramientas que uso',
      title: 'Las herramientas detrás de mi trabajo',
    },
  },
  contact: {
    hero: {
      badge: 'Empezar un proyecto',
      title: 'Cuéntame tu nuevo proyecto',
      description:
        'Me encantará saber de ti. Envía un mensaje con el formulario de abajo, o escríbeme por uno de los otros canales.',
    },
    form: {
      title: 'Detalles del proyecto',
      submit: 'Enviar mensaje',
      success: 'Gracias, tu mensaje está en camino. Te respondo en un día laborable.',
      nameLabel: 'Tu nombre',
      emailLabel: 'Dirección de email',
      namePlaceholder: 'Ana García',
      emailPlaceholder: 'ana@ejemplo.com',
      subjectPlaceholder: 'Un sitio web nuevo',
      messagePlaceholder: 'Cuéntame tu proyecto…',
    },
    map: {
      ariaLabel: 'Mapa con la ubicación de {name}',
      placeholderTitle: 'Dónde estamos',
    },
    other: {
      title: 'Otros canales',
      lead: '¿Prefieres un canal directo? Elige el que mejor te venga.',
      email: 'Email',
      emailNote: 'Escríbeme',
      socialNote: 'Sígueme',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
  },
  // The search page's line and its field: the whole site, not only articles.
  search: {
    description: 'Busca en este sitio.',
    placeholder: 'Buscar en este sitio…',
    topicsBadge: 'Temas',
    topicsTitle: 'Explora por tema',
    topicsLead: 'De qué tratan los artículos y los proyectos.',
    filterLabel: 'Mostrar',
    filterAll: 'Todo',
    filterPosts: 'Artículos',
    filterProjects: 'Proyectos',
    filterPages: 'Páginas',
    typePost: 'Artículo',
    typeProject: 'Proyecto',
    typePage: 'Página',
  },
};

export default es;
