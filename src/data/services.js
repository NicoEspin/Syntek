import { editorial } from "@/data/editorial";

const DEFAULT_LOCALE = "es";

const localizedText = (es, en) => ({ es, en });

const primaryServiceSlugs = [
  "desarrollo-web",
  "landing-pages",
  "software-a-medida",
  "automatizaciones",
  "ecommerce",
  "branding",
];

const serviceEntries = [
  {
    slug: "desarrollo-web",
    updatedAt: "2026-12-07",
    relatedProjectIds: ["cari-turismo"],
    relatedServiceSlugs: ["landing-pages", "software-a-medida", "automatizaciones", "ecommerce"],
  },
  {
    slug: "landing-pages",
    updatedAt: "2026-12-07",
    shortLabel: localizedText("Landing Pages", "Landing Pages"),
    eyebrow: localizedText(
      "Páginas pensadas para captar y convertir",
      "Pages designed to capture and convert",
    ),
    title: localizedText(
      "Landing pages profesionales para vender, captar leads y presentar tu negocio",
      "Professional landing pages to sell, capture leads and present your business",
    ),
    description: localizedText(
      "Creamos landings con una narrativa clara, una estética fuerte y una arquitectura de conversión pensada para campañas, lanzamientos, servicios y negocios locales.",
      "We build landing pages with a clear narrative, strong aesthetics and a conversion architecture designed for campaigns, launches, services and local businesses.",
    ),
    metaTitle: localizedText(
      "Landing pages profesionales para negocios | Synttek",
      "Professional landing pages for businesses | Synttek",
    ),
    metaDescription: localizedText(
      "Diseñamos landing pages profesionales para campañas, productos, servicios y negocios que necesitan explicar mejor su propuesta y convertir más.",
      "We design professional landing pages for campaigns, products, services and businesses that need to communicate their offer clearly and convert more.",
    ),
    heroPoints: [
      localizedText("Campañas, lanzamientos y servicios", "Campaigns, launches and services"),
      localizedText("Copy claro con jerarquía visual fuerte", "Clear copy with strong visual hierarchy"),
      localizedText("WhatsApp, formularios y analytics integrados", "WhatsApp, forms and analytics integrated"),
    ],
    idealFor: [
      localizedText("Negocios que venden un servicio principal", "Businesses selling a primary service"),
      localizedText("Campañas de Google Ads o Instagram", "Google Ads or Instagram campaigns"),
      localizedText("Hoteles, turismo, gastronomía o marcas locales", "Hotels, tourism, hospitality or local brands"),
    ],
    problems: [
      {
        title: localizedText("Campañas que llevan tráfico a páginas flojas", "Campaigns driving traffic to weak pages"),
        body: localizedText(
          "Si el destino no está diseñado para explicar y convertir, el presupuesto publicitario se diluye.",
          "If the destination is not designed to explain and convert, ad spend gets diluted.",
        ),
      },
      {
        title: localizedText("Demasiada información, poca dirección", "Too much information, not enough direction"),
        body: localizedText(
          "Muchas páginas mezclan todo y terminan perdiendo foco. Una buena landing ordena el mensaje y acelera la decisión.",
          "Many pages mix everything together and lose focus. A strong landing page organizes the message and speeds up the decision.",
        ),
      },
      {
        title: localizedText("Poca confianza en el primer impacto", "Low trust in the first impression"),
        body: localizedText(
          "Cuando la estética, el copy y la estructura no están alineados, el usuario duda antes de consultar.",
          "When aesthetics, copy and structure are not aligned, users hesitate before reaching out.",
        ),
      },
    ],
    includes: [
      {
        title: localizedText("Propuesta clara arriba del fold", "A clear offer above the fold"),
        body: localizedText(
          "Mensaje directo, visual fuerte y CTA visible desde el primer scroll.",
          "Direct messaging, strong visuals and visible CTA from the first scroll.",
        ),
      },
      {
        title: localizedText("Bloques de persuasión", "Persuasion blocks"),
        body: localizedText(
          "Problema, solución, beneficios, prueba visual, FAQs y cierre comercial en un recorrido coherente.",
          "Problem, solution, benefits, visual proof, FAQs and commercial close in one coherent journey.",
        ),
      },
      {
        title: localizedText("Captura de consultas", "Lead capture"),
        body: localizedText(
          "Formularios, WhatsApp, botones de contacto y eventos medibles para no perder intención.",
          "Forms, WhatsApp, contact buttons and measurable events so intent is not lost.",
        ),
      },
      {
        title: localizedText("Base técnica seria", "A solid technical base"),
        body: localizedText(
          "Performance, estructura semántica, responsive real y una implementación lista para escalar.",
          "Performance, semantic structure, true responsiveness and an implementation ready to scale.",
        ),
      },
    ],
    process: [
      {
        title: localizedText("Enfoque", "Positioning"),
        body: localizedText(
          "Definimos qué tiene que entender el usuario, qué objeción hay que bajar y qué acción queremos provocar.",
          "We define what the user needs to understand, which objections must be reduced and what action we want to trigger.",
        ),
      },
      {
        title: localizedText("Narrativa", "Narrative"),
        body: localizedText(
          "Construimos una secuencia de contenido que mantenga atención y lleve al siguiente paso con naturalidad.",
          "We build a content sequence that keeps attention and moves people toward the next step naturally.",
        ),
      },
      {
        title: localizedText("Diseño y motion", "Design and motion"),
        body: localizedText(
          "Diseñamos una pieza visual con intención, ritmo y una identidad alineada al valor de la marca.",
          "We design a visual piece with intention, rhythm and an identity aligned to your brand value.",
        ),
      },
      {
        title: localizedText("Activación", "Activation"),
        body: localizedText(
          "Dejamos la landing lista para conectar campañas, medir resultados y capturar consultas reales.",
          "We leave the landing ready to connect campaigns, measure performance and capture real inquiries.",
        ),
      },
    ],
    approachTitle: localizedText(
      "Una landing no es una versión corta de una web. Es una pieza con una sola misión.",
      "A landing page is not a short website. It is a piece with one mission.",
    ),
    approachBody: localizedText(
      "Por eso trabajamos foco, secuencia, objeciones y fricción. Cuando todo apunta a una misma acción, la página deja de decorar y empieza a vender.",
      "That is why we focus on sequence, objections and friction. When everything points toward the same action, the page stops decorating and starts selling.",
    ),
    stack: [
      localizedText("Diseño editorial y jerarquía visual", "Editorial design and visual hierarchy"),
      localizedText("Next.js, React y animaciones suaves con intención", "Next.js, React and intentional motion"),
      localizedText("Integración con WhatsApp, forms y tracking", "Integration with WhatsApp, forms and tracking"),
      localizedText("Optimización para campañas y SEO base", "Optimization for campaigns and baseline SEO"),
    ],
    faqs: [],
    relatedProjectIds: ["hotel-california", "viajes-cordoba", "cari-turismo"],
    relatedServiceSlugs: ["desarrollo-web", "software-a-medida", "automatizaciones", "ecommerce"],
  },
  {
    slug: "software-a-medida",
    updatedAt: "2026-12-07",
    relatedProjectIds: ["synttek-leads-engine"],
    relatedServiceSlugs: ["automatizaciones", "desarrollo-web", "ecommerce"],
  },
  {
    slug: "automatizaciones",
    updatedAt: "2026-12-07",
    relatedProjectIds: ["synttek-leads-engine"],
    relatedServiceSlugs: ["software-a-medida", "desarrollo-web", "ecommerce"],
  },
  {
    slug: "ecommerce",
    updatedAt: "2026-12-07",
    shortLabel: localizedText("Ecommerce", "Ecommerce"),
    eyebrow: localizedText(
      "Experiencias de compra más claras y profesionales",
      "Clearer, more professional buying experiences",
    ),
    title: localizedText(
      "Ecommerce y tiendas online para negocios que quieren vender mejor",
      "Ecommerce and online stores for businesses that want to sell better",
    ),
    description: localizedText(
      "Diseñamos tiendas online, catálogos digitales y recorridos de compra para marcas que necesitan vender por internet con más claridad, confianza y control.",
      "We design online stores, digital catalogs and buying journeys for brands that need to sell online with more clarity, trust and control.",
    ),
    metaTitle: localizedText(
      "Ecommerce y tiendas online para negocios | Synttek",
      "Ecommerce and online stores for businesses | Synttek",
    ),
    metaDescription: localizedText(
      "Creamos ecommerce, tiendas online y catálogos digitales para negocios que quieren vender con una presencia más sólida que solo redes sociales.",
      "We build ecommerce, online stores and digital catalogs for businesses that want a stronger sales presence than social media alone.",
    ),
    heroPoints: [
      localizedText("Tiendas online y catálogos digitales", "Online stores and digital catalogs"),
      localizedText("Experiencia de compra pensada para convertir", "Buying journeys designed to convert"),
      localizedText("Base técnica lista para crecer", "Technical base ready to scale"),
    ],
    idealFor: [
      localizedText("Negocios que hoy venden por Instagram o WhatsApp", "Businesses currently selling through Instagram or WhatsApp"),
      localizedText("Marcas que necesitan una tienda más profesional", "Brands needing a more professional store"),
      localizedText("Equipos que quieren ordenar catálogo, pagos o consultas", "Teams that need better control over catalog, payments or inquiries"),
    ],
    problems: [
      {
        title: localizedText("Vender solo por mensajes sueltos", "Selling through scattered messages only"),
        body: localizedText(
          "Cuando todo depende del chat, el proceso de compra se vuelve lento, confuso y difícil de escalar.",
          "When everything depends on chat, the buying process becomes slow, confusing and hard to scale.",
        ),
      },
      {
        title: localizedText("Catálogo sin estructura", "A catalog without structure"),
        body: localizedText(
          "Sin jerarquía clara de productos, filtros y presentación, la tienda pierde capacidad de conversión.",
          "Without clear product hierarchy, filters and presentation, the store loses conversion power.",
        ),
      },
      {
        title: localizedText("Experiencia poco confiable", "An experience that feels unreliable"),
        body: localizedText(
          "Si la interfaz se ve improvisada, el usuario duda más al momento de comprar o consultar.",
          "If the interface feels improvised, users hesitate more when it is time to buy or inquire.",
        ),
      },
    ],
    includes: [
      {
        title: localizedText("Arquitectura comercial", "Commercial architecture"),
        body: localizedText(
          "Definimos categorías, fichas, destacados y recorridos para que el catálogo se entienda rápido.",
          "We define categories, product detail pages, highlights and journeys so the catalog feels easy to understand.",
        ),
      },
      {
        title: localizedText("Diseño de conversión", "Conversion-focused design"),
        body: localizedText(
          "Trabajamos confianza, claridad y jerarquía visual para reducir fricción en el proceso de compra.",
          "We work on trust, clarity and visual hierarchy to reduce friction in the buying process.",
        ),
      },
      {
        title: localizedText("Integraciones de venta", "Sales integrations"),
        body: localizedText(
          "Podemos integrar pagos, catálogos, consultas, formularios, analytics o procesos complementarios del negocio.",
          "We can integrate payments, catalog systems, inquiries, forms, analytics and supporting business workflows.",
        ),
      },
      {
        title: localizedText("Escalabilidad", "Scalability"),
        body: localizedText(
          "La tienda queda preparada para crecer en productos, campañas, tráfico o complejidad operativa.",
          "The store is prepared to grow in product count, campaigns, traffic or operational complexity.",
        ),
      },
    ],
    process: [
      {
        title: localizedText("Definición comercial", "Commercial definition"),
        body: localizedText(
          "Entendemos cómo vendés hoy, qué fricción existe y qué recorrido de compra conviene construir.",
          "We understand how you sell today, where the friction is and what buying journey makes the most sense.",
        ),
      },
      {
        title: localizedText("Diseño del recorrido", "Journey design"),
        body: localizedText(
          "Organizamos home, categorías, fichas y CTAs para que el usuario llegue más fácil a la acción.",
          "We organize home, categories, product pages and CTAs so users reach action more easily.",
        ),
      },
      {
        title: localizedText("Implementación", "Implementation"),
        body: localizedText(
          "Desarrollamos la experiencia con foco en velocidad, claridad y una base técnica estable.",
          "We implement the experience with focus on speed, clarity and a stable technical foundation.",
        ),
      },
      {
        title: localizedText("Medición", "Measurement"),
        body: localizedText(
          "Dejamos eventos, contacto y puntos de análisis listos para mejorar la conversión con evidencia.",
          "We leave measurement events, contact points and analysis hooks in place so conversion can improve with evidence.",
        ),
      },
    ],
    approachTitle: localizedText(
      "Una tienda no vende por existir. Vende cuando el recorrido baja fricción y construye confianza.",
      "A store does not sell just because it exists. It sells when the journey reduces friction and builds trust.",
    ),
    approachBody: localizedText(
      "Por eso trabajamos experiencia, estructura y dirección visual con el mismo cuidado que la implementación técnica.",
      "That is why we treat experience, structure and visual direction with the same care as the technical implementation.",
    ),
    stack: [
      localizedText("Experiencias ecommerce y catálogos digitales", "Ecommerce experiences and digital catalogs"),
      localizedText("Jerarquía visual, fichas y CTAs claros", "Visual hierarchy, product pages and clear CTAs"),
      localizedText("Integración con pagos, formularios o consultas", "Integration with payments, forms or inquiry flows"),
      localizedText("SEO técnico y performance para páginas comerciales", "Technical SEO and performance for commercial pages"),
    ],
    faqs: [],
    relatedProjectIds: ["thumblify", "hotel-california"],
    relatedServiceSlugs: ["desarrollo-web", "landing-pages", "software-a-medida", "automatizaciones", "branding"],
  },
  {
    slug: "branding",
    updatedAt: "2026-05-25T00:00:00.000Z",
    shortLabel: localizedText("Branding", "Branding"),
    eyebrow: localizedText(
      "Identidad visual con criterio y carácter",
      "Visual identity with judgment and character",
    ),
    title: localizedText(
      "Branding para marcas que necesitan verse a la altura de lo que venden",
      "Branding for brands that need to look as strong as what they sell",
    ),
    description: localizedText(
      "Construimos identidades visuales con dirección, sistema y personalidad para negocios que ya no quieren verse improvisados ni genéricos.",
      "We build visual identities with direction, system and personality for businesses that no longer want to look improvised or generic.",
    ),
    metaTitle: localizedText(
      "Branding e identidad visual para marcas | Synttek",
      "Branding and visual identity for brands | Synttek",
    ),
    metaDescription: localizedText(
      "Diseñamos branding e identidad visual para marcas y negocios que necesitan una presencia más sólida, coherente y memorable.",
      "We design branding and visual identity systems for brands that need a stronger, more coherent and more memorable presence.",
    ),
    heroPoints: [
      localizedText("Identidad visual y sistema gráfico", "Visual identity and graphic system"),
      localizedText("Dirección estética con intención comercial", "Art direction with commercial intent"),
      localizedText("Base lista para web, redes y piezas digitales", "A base prepared for web, social and digital assets"),
    ],
    idealFor: [
      localizedText("Marcas nuevas que necesitan nacer con criterio", "New brands that need to launch with judgment"),
      localizedText("Negocios que ya venden bien pero se ven flojos", "Businesses that sell well but still look weak"),
      localizedText("Empresas que necesitan coherencia visual real", "Companies that need real visual consistency"),
    ],
    problems: [
      {
        title: localizedText("Identidades que no transmiten valor", "Identities that fail to communicate value"),
        body: localizedText(
          "Si la marca se ve barata, genérica o desordenada, el usuario lo interpreta antes de leer una sola línea.",
          "If the brand looks cheap, generic or disorganized, users read that before they read a single line.",
        ),
      },
      {
        title: localizedText("Piezas sin sistema", "Assets without a system"),
        body: localizedText(
          "Cuando cada pieza visual se resuelve improvisando, la marca pierde consistencia y autoridad.",
          "When every visual piece is solved through improvisation, the brand loses consistency and authority.",
        ),
      },
      {
        title: localizedText("Estética sin dirección", "Aesthetics without direction"),
        body: localizedText(
          "No alcanza con que algo sea lindo. Tiene que encajar con el negocio, el mercado y la percepción que querés construir.",
          "It is not enough for something to look good. It has to fit the business, the market and the perception you want to build.",
        ),
      },
    ],
    includes: [
      {
        title: localizedText("Dirección visual", "Visual direction"),
        body: localizedText(
          "Definimos el tono estético, el universo visual y el nivel de sofisticación que la marca necesita proyectar.",
          "We define the aesthetic tone, visual universe and level of sophistication the brand needs to project.",
        ),
      },
      {
        title: localizedText("Sistema gráfico", "Graphic system"),
        body: localizedText(
          "Construimos una lógica de colores, tipografía, recursos y composición que sostenga la identidad más allá del logo.",
          "We build a logic of color, typography, visual resources and composition that supports the identity beyond the logo.",
        ),
      },
      {
        title: localizedText("Aplicación digital", "Digital application"),
        body: localizedText(
          "La identidad se piensa para web, redes, piezas de campaña o productos digitales, no como un archivo aislado.",
          "The identity is designed for websites, social, campaigns or digital products, not as an isolated file.",
        ),
      },
      {
        title: localizedText("Coherencia operable", "Operable consistency"),
        body: localizedText(
          "La marca queda lista para aplicarse con criterio, sin depender siempre de improvisación o gusto del momento.",
          "The brand is left ready to be applied with judgment, without depending on improvisation or shifting taste.",
        ),
      },
    ],
    process: [
      {
        title: localizedText("Lectura de marca", "Brand reading"),
        body: localizedText(
          "Entendemos negocio, posicionamiento y percepción actual antes de diseñar cualquier forma o estilo.",
          "We understand the business, positioning and current perception before designing any form or style.",
        ),
      },
      {
        title: localizedText("Dirección estética", "Aesthetic direction"),
        body: localizedText(
          "Probamos caminos visuales con intención hasta encontrar una dirección que sostenga la narrativa correcta.",
          "We test visual directions with intention until we find the one that supports the right narrative.",
        ),
      },
      {
        title: localizedText("Sistema", "System"),
        body: localizedText(
          "Bajamos la identidad a reglas, recursos y aplicaciones para que no quede en una idea suelta.",
          "We turn the identity into rules, resources and applications so it does not remain a loose idea.",
        ),
      },
      {
        title: localizedText("Implementación", "Implementation"),
        body: localizedText(
          "La conectamos con el resto del ecosistema digital para que la marca realmente se sienta coherente en uso.",
          "We connect it with the rest of the digital ecosystem so the brand feels coherent in real use.",
        ),
      },
    ],
    approachTitle: localizedText(
      "Una marca no se fortalece con decoración. Se fortalece con dirección.",
      "A brand is not strengthened by decoration. It is strengthened by direction.",
    ),
    approachBody: localizedText(
      "Por eso trabajamos el branding como sistema y no como pieza suelta: la identidad tiene que verse bien, pero sobre todo tiene que sostener percepción, consistencia y valor comercial.",
      "That is why we treat branding as a system, not a loose asset: the identity has to look good, but above all it has to sustain perception, consistency and commercial value.",
    ),
    stack: [
      localizedText("Dirección visual y sistema gráfico", "Visual direction and graphic system"),
      localizedText("Identidad lista para web y producto digital", "Identity prepared for web and digital product"),
      localizedText("Aplicaciones pensadas con criterio contemporáneo", "Applications designed with contemporary judgment"),
      localizedText("Coherencia entre marca, interfaz y presencia digital", "Coherence between brand, interface and digital presence"),
    ],
    faqs: [
      {
        question: localizedText("¿Branding es solo hacer un logo?", "Is branding just about creating a logo?"),
        answer: localizedText(
          "No. El logo es una parte. El branding real define tono, sistema visual, coherencia y percepción de marca en todos los puntos de contacto.",
          "No. The logo is only one part. Real branding defines tone, visual system, coherence and brand perception across all touchpoints.",
        ),
      },
      {
        question: localizedText("¿Puede conectarse con la web o una landing?", "Can branding connect directly with a website or landing page?"),
        answer: localizedText(
          "Sí. De hecho, ahí es donde más valor tiene. Una identidad bien pensada hace que la web se vea más coherente, confiable y memorable.",
          "Yes. In fact, that is where it becomes most valuable. A well-built identity makes the website feel more coherent, trustworthy and memorable.",
        ),
      },
      {
        question: localizedText("¿Sirve para marcas nuevas y también para rediseños?", "Does it work for both new brands and redesigns?"),
        answer: localizedText(
          "Sí. Podemos construir una identidad desde cero o reordenar una marca que ya existe pero quedó vieja, floja o inconsistente.",
          "Yes. We can build an identity from scratch or reorganize an existing brand that has become outdated, weak or inconsistent.",
        ),
      },
      {
        question: localizedText("¿Entregan una identidad aplicable o solo una propuesta visual?", "Do you deliver an identity that can be applied, or just a visual concept?"),
        answer: localizedText(
          "La idea es dejar una base aplicable. No nos interesa vender humo visual si después nadie puede usarlo con criterio.",
          "The goal is to leave an applicable foundation. We are not interested in selling visual smoke if nobody can use it with judgment afterwards.",
        ),
      },
    ],
    relatedProjectIds: ["nox-branding", "hotel-california"],
    relatedServiceSlugs: ["desarrollo-web", "landing-pages", "ecommerce"],
  },
];

const localizeService = (service, locale = DEFAULT_LOCALE) => {
  const copy = editorial[locale]?.services[service.slug];
  if (copy?.title) return { ...service, ...copy };

  return {
    ...service,
    shortLabel: service.shortLabel[locale] ?? service.shortLabel[DEFAULT_LOCALE],
    eyebrow: service.eyebrow[locale] ?? service.eyebrow[DEFAULT_LOCALE],
    title: service.title[locale] ?? service.title[DEFAULT_LOCALE],
    description: service.description[locale] ?? service.description[DEFAULT_LOCALE],
    metaTitle: service.metaTitle[locale] ?? service.metaTitle[DEFAULT_LOCALE],
    metaDescription:
      service.metaDescription[locale] ?? service.metaDescription[DEFAULT_LOCALE],
    heroPoints: service.heroPoints.map(
      (item) => item[locale] ?? item[DEFAULT_LOCALE],
    ),
    idealFor: service.idealFor.map((item) => item[locale] ?? item[DEFAULT_LOCALE]),
    problems: service.problems.map((item) => ({
      title: item.title[locale] ?? item.title[DEFAULT_LOCALE],
      body: item.body[locale] ?? item.body[DEFAULT_LOCALE],
    })),
    includes: service.includes.map((item) => ({
      title: item.title[locale] ?? item.title[DEFAULT_LOCALE],
      body: item.body[locale] ?? item.body[DEFAULT_LOCALE],
    })),
    process: service.process.map((item) => ({
      title: item.title[locale] ?? item.title[DEFAULT_LOCALE],
      body: item.body[locale] ?? item.body[DEFAULT_LOCALE],
    })),
    approachTitle:
      service.approachTitle[locale] ?? service.approachTitle[DEFAULT_LOCALE],
    approachBody:
      service.approachBody[locale] ?? service.approachBody[DEFAULT_LOCALE],
    stack: service.stack.map((item) => item[locale] ?? item[DEFAULT_LOCALE]),
    faqs: service.faqs.map((item) => ({
      question: item.question[locale] ?? item.question[DEFAULT_LOCALE],
      answer: item.answer[locale] ?? item.answer[DEFAULT_LOCALE],
    })),
    ...copy,
  };
};

export const services = serviceEntries;

export const getPrimaryServiceSlugs = () => primaryServiceSlugs;

export const getPrimaryServices = (locale = DEFAULT_LOCALE) =>
  primaryServiceSlugs
    .map((slug) => getServiceBySlug(slug, locale))
    .filter(Boolean);

export const getServiceBySlug = (slug, locale = DEFAULT_LOCALE) => {
  const service = serviceEntries.find((entry) => entry.slug === slug);
  return service ? localizeService(service, locale) : undefined;
};
