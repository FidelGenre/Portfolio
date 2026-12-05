// Diccionario de traducciones EN / ES.
// Las claves se consumen vía el hook useLang() -> t.<seccion>.<clave>
export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      greeting: "Hello, I'm",
      title: "Software Developer",
      description: "Crafting web experiences with modern technologies and clean code.",
      tagline: "I write the code so you don’t have to — let’s connect!",
      viewWork: "View Work",
      contactMe: "Contact Me",
      goToAbout: "Go to About",
      learnMore: "Learn more about me",
    },
    about: {
      title: "About Me",
      p1: "I'm Fidel Genre, a Software Engineer dedicated to building scalable digital solutions that bridge the gap between robust enterprise architectures and modern web technologies.",
      p2: "I specialize in crafting high-performance applications with a strong focus on security, efficiency, and user experience. Whether I'm architecting complex relational databases, building RESTful APIs, or developing dynamic interfaces, I enjoy transforming complex challenges into elegant, production-ready solutions.",
      p3: "I am driven by a constant curiosity for emerging technologies and a commitment to clean code. My goal is to create impactful digital experiences that are both functional and future-proof.",
      viewCV: "View CV",
      introduction: "INTRODUCTION",
      overviewTitle: "Overview.",
      overviewDescription:
        "These are the areas I work on, along with the technologies and tools I use to build efficient, scalable, and user-friendly solutions.",
      developer: "Developer",
      technologies: "Technologies",
      tools: "Tools & Platforms",
      viewMore: "View More",
      viewLess: "View Less",
    },
    projects: {
      title: "My Recent Works",
      subtitle: "Here are a few projects I've worked on recently.",
      viewProject: "View Project",
      code: "Code",
      viewMore: "View More",
      viewLess: "View Less",
      seeMore: "See More on GitHub",
      items: {
        ecommerce: {
          title: "E-Commerce/Inventory-Gestor",
          description:
            "e-commerce project for a coffee beans brand. Users can explore different coffee products, view detailed information, add items to the cart, and place orders. The system also includes basic product and inventory management features",
          features: [
            "Public storefront with product catalog, search filters and shopping cart",
            "MercadoPago checkout integration with order confirmation emails",
            "Admin panel: inventory management, sales tracking and KPI dashboard",
            "JWT authentication with Spring Security and role-based access control",
          ],
        },
        lpticket: {
          title: "LPTicket",
          description:
            "Digital ticketing platform to buy, sell, publish and validate tickets. Features a fully responsive web app and native iOS & Android applications built with React Native. Includes QR / PDF / Apple & Google Wallet tickets, Stripe payments, and an AI support assistant.",
          features: [
            "Multi-format tickets: QR code, PDF, Apple Wallet & Google Wallet passes",
            "Stripe payment processing with organizer dashboard and analytics",
            "AI-powered support assistant (Sara) for buyers and organizers",
            "Multi-category events: concerts, sports, theater, comedy and more",
          ],
        },
        elpacto: {
          title: "El Pacto BC",
          description:
            "Digital-native basketball club fan app (PWA). Fans take part in club decisions, earn XP and credits, follow events, spin a daily reward wheel, vote in the community and support social-impact projects.",
          features: [
            "Fan dashboard with XP, daily streak multiplier and season progress badges",
            "Animated daily reward spin wheel with credits, XP boosts and surprise prizes",
            "Community hub: activity feed, real-time chat and club decision voting",
            "PWA installable on mobile with real-time updates via Socket.IO",
          ],
        },
        stealthbid: {
          title: "StealthBid (Agentic Commerce Web3)",
          description:
            "First B2B marketplace for autonomous AI agents. Features privacy-first negotiations using SKALE BITE v2 (Threshold Encryption), gasless settlements via Coinbase x402, and verifiable audit trails with Google AP2.",
          features: [
            "Privacy-first bidding with SKALE BITE v2 threshold encryption",
            "Gasless B2B settlements via Coinbase x402 protocol",
            "Autonomous AI agents negotiate and transact without human intervention",
            "Verifiable on-chain audit trails with Google AP2 + Gemini",
          ],
        },
        petparadise: {
          title: "Pet Paradise Shop",
          description:
            "Online pet products store built with Next.js and Tailwind CSS, connected to Shopify as a headless backend via the Storefront API. Features a product catalog, shopping cart, Shopify checkout, and a contact form sent via Gmail.",
          features: [
            "Shopify Storefront API integration: real-time catalog, cart and checkout",
            "Demo mode: works with sample products when Shopify is not configured",
            "Contact form with Nodemailer + Gmail email delivery",
            "Fully responsive design with dynamic product detail pages",
          ],
        },
        nexfy: {
          title: "Nexfy",
          description:
            "Global network connecting freelance sales agents on commission with business opportunities. Companies post verified opportunities, agents apply and close deals, and the platform handles contracts, payments and performance tracking.",
          features: [
            "Opportunity matching between commission-based sales agents and companies",
            "Stripe-powered commission management and secure payments",
            "Digital contracts with legally binding e-signatures",
            "Agent performance dashboard: sales, commissions and closing time",
          ],
        },
        arkadyus: {
          title: "Arkadyus",
          description:
            "Browser-based arcade of real-time 1v1 skill games. Players fight public or private battles, climb the ranking, enter paid matches for a pot in USDC on Solana, and watch any match live in the Colosseum.",
          features: [
            "Real-time 1v1 duels (FatalBlow) with server-authoritative results to prevent cheating",
            "USDC on Solana wagering: free daily battles plus paid matches for a pot",
            "Live spectating in the Colosseum: watch and bet on ongoing matches",
            "NestJS + Socket.IO real-time backend with Supabase for ranking and accounts",
          ],
        },
        fiskit: {
          title: "FisKit",
          description:
            "API-based electronic invoicing for Argentina's ARCA (formerly AFIP). Send a JSON request and get back the invoice number and CAE — FisKit handles the SOAP calls, certificate signing, WSAA tickets, numbering and ARCA outages, with an automatic Mercado Pago integration that invoices every approved payment.",
          features: [
            "REST API: POST a JSON invoice request, get the CAE and invoice number back",
            "Automatic Mercado Pago integration: invoices and emails the PDF on every approved payment",
            "Handles ARCA's WSFEv1 SOAP, WSAA tickets, certificate signing and numbering",
            "AES-256-GCM certificate encryption with row-level data isolation per company",
          ],
        },
        threadly: {
          title: "Threadly",
          description:
            "SaaS that finds Reddit threads where people are asking for a product like yours, prioritizes the ones already ranking on Google, and drafts a reply or DM matching each community's tone — you review it and post it yourself.",
          features: [
            "Scans Reddit for discussions matching a product's keywords and scores relevance",
            "Prioritizes threads that already rank in Google search results",
            "Drafts AI-written replies and DMs matched to each subreddit's tone",
            "Credit-based usage with manual review before posting — no auto-posting",
          ],
        },
      },
    },
    contact: {
      title: "Contact",
      subtitle:
        "Do you have a project in mind? Don’t hesitate to contact me. I’m always open to discussing new projects, creative ideas, or opportunities.",
      infoTitle: "Contact Information",
      location: "Argentina",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send Message",
      sending: "Sending...",
      success: "Message sent",
      error: "❌ Something went wrong.",
      network: "❌ Network error. Please try again.",
    },
    footer: {
      rights: "© 2026 Fidel Genre. All rights reserved.",
    },
  },

  es: {
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      projects: "Proyectos",
      contact: "Contacto",
    },
    hero: {
      greeting: "Hola, soy",
      title: "Desarrollador de Software",
      description: "Creando experiencias web con tecnologías modernas y código limpio.",
      tagline: "Yo escribo el código para que vos no tengas que hacerlo — ¡conectemos!",
      viewWork: "Ver Proyectos",
      contactMe: "Contactame",
      goToAbout: "Ir a Sobre mí",
      learnMore: "Conocé más sobre mí",
    },
    about: {
      title: "Sobre mí",
      p1: "Soy Fidel Genre, un Ingeniero de Software dedicado a construir soluciones digitales escalables que conectan arquitecturas empresariales robustas con tecnologías web modernas.",
      p2: "Me especializo en crear aplicaciones de alto rendimiento con un fuerte enfoque en seguridad, eficiencia y experiencia de usuario. Ya sea diseñando bases de datos relacionales complejas, construyendo APIs RESTful o desarrollando interfaces dinámicas, disfruto transformar desafíos complejos en soluciones elegantes y listas para producción.",
      p3: "Me impulsa una curiosidad constante por las tecnologías emergentes y un compromiso con el código limpio. Mi objetivo es crear experiencias digitales con impacto, que sean funcionales y preparadas para el futuro.",
      viewCV: "Ver CV",
      introduction: "INTRODUCCIÓN",
      overviewTitle: "Resumen.",
      overviewDescription:
        "Estas son las áreas en las que trabajo, junto con las tecnologías y herramientas que uso para construir soluciones eficientes, escalables y fáciles de usar.",
      developer: "Desarrollador",
      technologies: "Tecnologías",
      tools: "Herramientas y Plataformas",
      viewMore: "Ver más",
      viewLess: "Ver menos",
    },
    projects: {
      title: "Mis Trabajos Recientes",
      subtitle: "Estos son algunos proyectos en los que trabajé recientemente.",
      viewProject: "Ver Proyecto",
      code: "Código",
      viewMore: "Ver Más",
      viewLess: "Ver Menos",
      seeMore: "Ver más en GitHub",
      items: {
        ecommerce: {
          title: "E-Commerce / Gestor de Inventario",
          description:
            "Proyecto de e-commerce para una marca de granos de café. Los usuarios pueden explorar distintos productos, ver información detallada, agregar artículos al carrito y realizar pedidos. El sistema también incluye funciones básicas de gestión de productos e inventario.",
          features: [
            "Tienda pública con catálogo, filtros de búsqueda y carrito de compras",
            "Integración de pago con MercadoPago y correos de confirmación de pedido",
            "Panel admin: gestión de inventario, seguimiento de ventas y KPIs",
            "Autenticación JWT con Spring Security y control de acceso por roles",
          ],
        },
        lpticket: {
          title: "LPTicket",
          description:
            "Plataforma de ticketing digital para comprar, vender, publicar y validar entradas. Cuenta con una versión web responsiva y aplicaciones nativas para iOS y Android desarrolladas con React Native. Incluye tickets con QR / PDF / Apple & Google Wallet, pagos con Stripe y un asistente con IA.",
          features: [
            "Tickets en múltiples formatos: QR, PDF, Apple Wallet y Google Wallet",
            "Pagos con Stripe, dashboard para organizadores y analíticas de eventos",
            "Asistente de soporte con IA (Sara) para compradores y organizadores",
            "Múltiples categorías: conciertos, deportes, teatro, comedia y más",
          ],
        },
        elpacto: {
          title: "El Pacto BC",
          description:
            "App de fans (PWA) de un club de baloncesto nativo digital. Los fans participan en decisiones del club, ganan XP y créditos, siguen eventos, giran una ruleta de recompensas diaria, votan en la comunidad y apoyan proyectos de impacto social.",
          features: [
            "Dashboard personal con XP, multiplicador de racha diaria y badges de temporada",
            "Ruleta de recompensa diaria animada con créditos, XP y premios sorpresa",
            "Centro de comunidad: feed, chat en tiempo real y votaciones del club",
            "PWA instalable en móvil con actualizaciones en tiempo real vía Socket.IO",
          ],
        },
        stealthbid: {
          title: "StealthBid (Comercio Agéntico Web3)",
          description:
            "Primer marketplace B2B para agentes de IA autónomos. Ofrece negociaciones privadas con SKALE BITE v2 (Cifrado por Umbral), liquidaciones sin gas vía Coinbase x402 y registros de auditoría verificables con Google AP2.",
          features: [
            "Subastas privadas con cifrado por umbral SKALE BITE v2",
            "Liquidaciones B2B sin gas vía protocolo Coinbase x402",
            "Agentes de IA autónomos que negocian y liquidan sin intervención humana",
            "Registros de auditoría verificables on-chain con Google AP2 + Gemini",
          ],
        },
        petparadise: {
          title: "Pet Paradise Shop",
          description:
            "Tienda online de productos para mascotas construida con Next.js y Tailwind CSS, conectada a Shopify como backend headless a través de la Storefront API. Incluye catálogo de productos, carrito, checkout de Shopify y formulario de contacto enviado por Gmail.",
          features: [
            "Integración con Shopify Storefront API: catálogo, carrito y checkout en tiempo real",
            "Modo demo: funciona con productos de muestra si Shopify no está configurado",
            "Formulario de contacto con Nodemailer + envío de email via Gmail",
            "Diseño completamente responsivo con páginas de detalle de producto dinámicas",
          ],
        },
        nexfy: {
          title: "Nexfy",
          description:
            "Red global que conecta agentes de venta freelance que trabajan a comisión con oportunidades de negocio. Las empresas publican oportunidades verificadas, los agentes postulan y cierran ventas, y la plataforma gestiona contratos, pagos y seguimiento de rendimiento.",
          features: [
            "Matching de oportunidades entre agentes de venta a comisión y empresas",
            "Gestión de comisiones y pagos seguros con Stripe",
            "Contratos digitales con firma electrónica con validez legal",
            "Dashboard de rendimiento del agente: ventas, comisiones y tiempo de cierre",
          ],
        },
        arkadyus: {
          title: "Arkadyus",
          description:
            "Arcade en el navegador de juegos de habilidad en tiempo real 1v1. Los jugadores pelean en partidas públicas o privadas, suben en el ranking, entran a batallas pagas por un pozo en USDC sobre Solana, y miran cualquier partida en vivo en el Coliseo.",
          features: [
            "Duelos 1v1 en tiempo real (FatalBlow) con resultados validados por servidor para evitar trampas",
            "Apuestas en USDC sobre Solana: batallas gratis diarias y partidas pagas por un pozo",
            "Modo espectador en vivo en el Coliseo: mirar y apostar en partidas en curso",
            "Backend en tiempo real con NestJS + Socket.IO y Supabase para ranking y cuentas",
          ],
        },
        fiskit: {
          title: "FisKit",
          description:
            "Facturación electrónica por API para ARCA (ex AFIP) en Argentina. Mandás un JSON y recibís el número de factura y el CAE — FisKit se encarga del SOAP, la firma del certificado, los tickets WSAA, la numeración y las caídas de ARCA, con integración automática a Mercado Pago que factura cada pago aprobado.",
          features: [
            "API REST: mandás un JSON con la factura y recibís el CAE y el número",
            "Integración automática con Mercado Pago: factura y manda el PDF por mail en cada pago aprobado",
            "Maneja el SOAP WSFEv1 de ARCA, los tickets WSAA, la firma del certificado y la numeración",
            "Certificados cifrados con AES-256-GCM y aislamiento de datos por empresa",
          ],
        },
        threadly: {
          title: "Threadly",
          description:
            "SaaS que encuentra hilos de Reddit donde la gente pide un producto como el tuyo, prioriza los que ya rankean en Google, y redacta una respuesta o DM con el tono de cada comunidad — vos lo revisás y lo publicás.",
          features: [
            "Escanea Reddit en busca de discusiones que coincidan con las keywords del producto y las puntúa por relevancia",
            "Prioriza los hilos que ya rankean en los resultados de búsqueda de Google",
            "Redacta respuestas y DMs con IA, adaptados al tono de cada subreddit",
            "Uso por créditos con revisión manual antes de publicar — sin auto-posteo",
          ],
        },
      },
    },
    contact: {
      title: "Contacto",
      subtitle:
        "¿Tenés un proyecto en mente? No dudes en contactarme. Siempre estoy abierto a hablar sobre nuevos proyectos, ideas creativas u oportunidades.",
      infoTitle: "Información de Contacto",
      location: "Argentina",
      name: "Nombre",
      email: "Email",
      message: "Mensaje",
      send: "Enviar Mensaje",
      sending: "Enviando...",
      success: "Mensaje enviado",
      error: "❌ Algo salió mal.",
      network: "❌ Error de red. Intentá de nuevo.",
    },
    footer: {
      rights: "© 2026 Fidel Genre. Todos los derechos reservados.",
    },
  },
} as const;

export type Lang = keyof typeof translations;
