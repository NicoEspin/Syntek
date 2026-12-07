import { editorial } from "@/data/editorial";
import antto from "@/app/assets/antto.webp";
import automatizarWhatsapp from "@/app/assets/blog/como-automatizar-consultas-whatsapp-negocio.webp";
import diseñoRedes from "@/app/assets/blog/diseño-synttek.webp";
import paginaNegocio from "@/app/assets/blog/pagina-negocio.webp";
import preciosWebArgentina2026 from "@/app/assets/blog/precio-web.webp";
import nico from "@/app/assets/nico.webp";
import agenteIA from "@/app/assets/blog/agente-de-ia.webp";
import landingPage from "@/app/assets/blog/que-es-una-landing-page.webp";

const DEFAULT_LOCALE = "es";

const localizedText = (es, en) => ({ es, en });

export const AUTHORS = {
  nico: {
    name: "Nicolás Espin",
    role: localizedText(editorial.es.author.role, editorial.en.author.role),
    bio: localizedText(editorial.es.author.bio, editorial.en.author.bio),
    image: nico,
    url: "https://nicolasespin.vercel.app/",
    sameAs: ["https://www.linkedin.com/in/nicol%C3%A1s-espin/"],
  },
  antto: {
    name: "Antto Cattalano",
    role: localizedText(
      "Co-Founder · Diseño Gráfico & UX/UI",
      "Co-Founder · Diseño Gráfico & UX/UI",
    ),
    bio: localizedText(
      "Diseña sistemas y automatizaciones que conectan herramientas reales con decisiones reales. Para Antto, la automatización es proceso, no decoración.",
      "Designs systems and automations that connect real tools to real decisions. For Antto, automation is process, not decoration.",
    ),
    image: antto,
    url: "https://anttonella-catalano.vercel.app/",
    sameAs: ["https://www.linkedin.com/in/anttonella-catalano-872439258/"],
  },
};

const heading = (es, en) => ({ type: "heading", text: localizedText(es, en) });
const subheading = (es, en) => ({
  type: "subheading",
  text: localizedText(es, en),
});
const paragraph = (es, en) => ({
  type: "paragraph",
  text: localizedText(es, en),
});
const quote = (es, en) => ({ type: "quote", text: localizedText(es, en) });
const callout = (eyebrowEs, eyebrowEn, titleEs, titleEn, textEs, textEn) => ({
  type: "callout",
  eyebrow: localizedText(eyebrowEs, eyebrowEn),
  title: localizedText(titleEs, titleEn),
  text: localizedText(textEs, textEn),
});
const postEntries = [
  {
    slug: "cuanto-sale-una-pagina-web-en-argentina-2026",
    category: "Desarrollo",
    image: preciosWebArgentina2026,
    author: "nico",
    date: "2026-06-24",
    updatedAt: "2026-12-07",
    readingMinutes: 4,
    featured: true,
  },
  {
    slug: "necesito-una-web-para-mi-negocio",
    category: "Desarrollo",
    image: paginaNegocio,
    author: "nico",
    date: "2026-06-06",
    updatedAt: "2026-12-07",
    readingMinutes: 4,
    featured: false,
  },
  {
    slug: "diseno-para-redes-sociales",
    category: "Diseño",
    title: localizedText(
      "Diseño para redes sociales: cómo hacer que tu marca se vea más profesional",
      "Social media design: how to make your brand look more professional",
    ),
    titleAccent: localizedText("redes sociales", "social media"),
    excerpt: localizedText(
      "El diseño para redes sociales no se trata solo de hacer publicaciones lindas. Se trata de construir una presencia visual clara, coherente y profesional que ayude a tu marca a comunicar mejor.",
      "Social media design is not just about making nice posts. It is about building a clear, consistent, and professional visual presence that helps your brand communicate better.",
    ),
    dek: localizedText(
      "Placas, historias, carruseles, portadas y piezas visuales pueden cambiar por completo la percepción de una marca. En esta guía te contamos qué incluye el diseño para redes sociales, cuándo conviene contratarlo y cómo usarlo estratégicamente.",
      "Posts, stories, carousels, covers, and visual pieces can completely change how a brand is perceived. In this guide, we explain what social media design includes, when it makes sense to hire it, and how to use it strategically.",
    ),
    image: diseñoRedes,
    author: "antto",
    date: "2026-07-06",
    readingMinutes: 7,
    featured: false,
    tags: [
      localizedText("Diseño", "Design"),
      localizedText("Redes Sociales", "Social Media"),
      localizedText("Branding", "Branding"),
      localizedText("Marketing Digital", "Digital Marketing"),
    ],
    body: [
      paragraph(
        "Cuando un negocio empieza a tomarse en serio su presencia digital, una de las primeras necesidades que aparece es simple: mejorar cómo se ve en redes sociales.",
        "When a business starts taking its digital presence seriously, one of the first needs that appears is simple: improving how it looks on social media.",
      ),
      paragraph(
        "Instagram, Facebook, LinkedIn o TikTok no son solo canales para publicar contenido. También funcionan como una vidriera digital. Muchas personas conocen una marca por primera vez a través de una publicación, una historia, un reel o una portada destacada.",
        "Instagram, Facebook, LinkedIn, or TikTok are not just channels for posting content. They also work as a digital storefront. Many people discover a brand for the first time through a post, a story, a reel, or a highlight cover.",
      ),
      callout(
        "Respuesta rápida",
        "Quick answer",
        "El diseño para redes sociales ayuda a que tu marca se vea más clara, profesional y confiable",
        "Social media design helps your brand look clearer, more professional, and more trustworthy",
        "No se trata solo de decorar publicaciones. Un buen diseño ordena la comunicación, mejora la percepción de la marca y hace que cada pieza visual tenga un objetivo: informar, vender, educar, generar confianza o llevar al usuario al siguiente paso.",
        "It is not just about decorating posts. Good design organizes communication, improves brand perception, and makes every visual piece have a goal: inform, sell, educate, build trust, or move the user to the next step.",
      ),

      heading(
        "Qué es el diseño para redes sociales",
        "What social media design is",
      ),
      paragraph(
        "El diseño para redes sociales es la creación de piezas visuales pensadas para comunicar una marca en plataformas digitales. Puede incluir placas para el feed, historias, carruseles, portadas de reels, anuncios, banners, miniaturas, plantillas y contenido gráfico para campañas.",
        "Social media design is the creation of visual pieces designed to communicate a brand on digital platforms. It can include feed posts, stories, carousels, reel covers, ads, banners, thumbnails, templates, and graphic content for campaigns.",
      ),
      paragraph(
        "Pero el diseño no debería empezar en la herramienta. Antes de abrir Canva, Figma, Photoshop o Illustrator, hay una pregunta más importante: qué necesita comunicar la marca y qué acción queremos que haga la persona que ve esa pieza.",
        "But design should not start in the tool. Before opening Canva, Figma, Photoshop, or Illustrator, there is a more important question: what does the brand need to communicate and what action do we want the person seeing that piece to take.",
      ),
      quote(
        "Una publicación linda puede llamar la atención. Una publicación bien pensada puede construir confianza y generar una acción.",
        "A nice post can catch attention. A well-planned post can build trust and generate action.",
      ),

      heading(
        "Por qué tu negocio necesita una identidad visual coherente en redes",
        "Why your business needs a consistent visual identity on social media",
      ),
      paragraph(
        "Una marca que publica con estilos, colores, tipografías y mensajes diferentes todo el tiempo puede verse improvisada, aunque el producto o servicio sea bueno. La falta de coherencia visual hace que sea más difícil recordar la marca y entender qué ofrece.",
        "A brand that posts with different styles, colors, fonts, and messages all the time can look improvised, even if the product or service is good. Lack of visual consistency makes it harder to remember the brand and understand what it offers.",
      ),
      paragraph(
        "En cambio, cuando las piezas visuales siguen una misma línea estética, la marca empieza a sentirse más sólida. El usuario reconoce el contenido más rápido, percibe más profesionalismo y entiende mejor el mensaje.",
        "On the other hand, when visual pieces follow the same aesthetic line, the brand starts feeling stronger. The user recognizes the content faster, perceives more professionalism, and understands the message better.",
      ),
      callout(
        "Clave estratégica",
        "Strategic key",
        "El diseño no reemplaza al contenido, lo potencia",
        "Design does not replace content, it enhances it",
        "Un buen diseño ayuda a que una idea se entienda mejor. Ordena la información, jerarquiza lo importante y hace que el mensaje sea más fácil de consumir.",
        "Good design helps an idea be understood better. It organizes information, gives hierarchy to what matters, and makes the message easier to consume.",
      ),

      heading(
        "Qué piezas incluye el diseño para redes sociales",
        "What pieces social media design includes",
      ),
      paragraph(
        "El diseño para redes puede adaptarse a distintos objetivos: vender, educar, informar, posicionar, anunciar una promoción o simplemente mantener una presencia activa y profesional.",
        "Social media design can adapt to different goals: selling, educating, informing, positioning, announcing a promotion, or simply maintaining an active and professional presence.",
      ),

      callout(
        "Feed",
        "Feed",
        "Placas para publicaciones",
        "Feed posts",
        "Son piezas visuales pensadas para comunicar una idea concreta: un servicio, una promoción, una frase, un beneficio, una novedad o un mensaje institucional.",
        "These are visual pieces designed to communicate a specific idea: a service, a promotion, a phrase, a benefit, news, or an institutional message.",
      ),
      callout(
        "Historias",
        "Stories",
        "Diseños rápidos y accionables",
        "Fast and actionable designs",
        "Las historias funcionan muy bien para comunicar novedades, promociones, recordatorios, encuestas, lanzamientos o mensajes más directos con llamados a la acción.",
        "Stories work very well for communicating updates, promotions, reminders, polls, launches, or more direct messages with calls to action.",
      ),
      callout(
        "Carruseles",
        "Carousels",
        "Contenido educativo o explicativo",
        "Educational or explanatory content",
        "Los carruseles permiten desarrollar una idea en varias pantallas. Son ideales para explicar procesos, mostrar beneficios, educar al público o presentar una propuesta con más profundidad.",
        "Carousels allow an idea to be developed across multiple slides. They are ideal for explaining processes, showing benefits, educating the audience, or presenting an offer in more depth.",
      ),
      callout(
        "Reels",
        "Reels",
        "Portadas y recursos visuales",
        "Covers and visual assets",
        "Aunque el reel sea video, el diseño sigue siendo importante: portada, textos en pantalla, separadores, marcos, placas de cierre y recursos que ayuden a reforzar la identidad de la marca.",
        "Even if a reel is video, design is still important: cover, on-screen text, separators, frames, closing slides, and assets that help reinforce the brand identity.",
      ),
      callout(
        "Plantillas",
        "Templates",
        "Sistema visual reutilizable",
        "Reusable visual system",
        "Las plantillas ayudan a mantener coherencia y velocidad. Sirven para que una marca pueda publicar con una estética consistente sin diseñar todo desde cero cada vez.",
        "Templates help maintain consistency and speed. They allow a brand to publish with a consistent aesthetic without designing everything from scratch each time.",
      ),

      heading(
        "Diseño para redes sociales no es solo hacer posts lindos",
        "Social media design is not just making pretty posts",
      ),
      paragraph(
        "Uno de los errores más comunes es pensar que el diseño para redes sociales consiste únicamente en hacer publicaciones atractivas. La estética importa, pero si la pieza no comunica bien, no se entiende o no tiene una intención clara, el diseño queda incompleto.",
        "One of the most common mistakes is thinking that social media design is only about making attractive posts. Aesthetics matter, but if the piece does not communicate well, is not understood, or has no clear intention, the design is incomplete.",
      ),
      paragraph(
        "Una buena pieza para redes debería responder al menos cuatro preguntas: qué se quiere comunicar, a quién está dirigido, qué debe entender la persona y qué acción debería hacer después.",
        "A good social media piece should answer at least four questions: what needs to be communicated, who it is for, what the person should understand, and what action they should take next.",
      ),

      subheading(
        "Diseño con objetivo comercial",
        "Design with a commercial goal",
      ),
      paragraph(
        "Si el objetivo es vender, el diseño tiene que destacar el producto, el beneficio, la promoción o el llamado a la acción. No alcanza con que se vea bien: tiene que ayudar a que la persona avance.",
        "If the goal is to sell, the design needs to highlight the product, benefit, promotion, or call to action. Looking good is not enough: it needs to help the person move forward.",
      ),

      subheading(
        "Diseño con objetivo educativo",
        "Design with an educational goal",
      ),
      paragraph(
        "Si el objetivo es educar, la pieza necesita jerarquía, ritmo y claridad. Los carruseles, por ejemplo, funcionan mejor cuando cada pantalla tiene una idea concreta y guía al usuario paso a paso.",
        "If the goal is to educate, the piece needs hierarchy, rhythm, and clarity. Carousels, for example, work better when each slide has one specific idea and guides the user step by step.",
      ),

      subheading("Diseño con objetivo de marca", "Design with a brand goal"),
      paragraph(
        "Si el objetivo es posicionar la marca, la coherencia visual se vuelve fundamental. Colores, tipografías, tono, composición y estilo deberían construir una sensación reconocible en el tiempo.",
        "If the goal is to position the brand, visual consistency becomes essential. Colors, fonts, tone, composition, and style should build a recognizable feeling over time.",
      ),

      heading(
        "Cuándo conviene contratar diseño para redes sociales",
        "When it makes sense to hire social media design",
      ),
      paragraph(
        "No todos los negocios necesitan publicar todos los días, pero casi todos necesitan verse profesionales cuando alguien entra a su perfil. Si tus redes son el primer punto de contacto con potenciales clientes, el diseño deja de ser un detalle.",
        "Not every business needs to post every day, but almost every business needs to look professional when someone enters its profile. If your social media is the first point of contact with potential customers, design stops being a detail.",
      ),
      callout(
        "Señales claras",
        "Clear signs",
        "Tu marca necesita mejorar su diseño en redes si...",
        "Your brand needs to improve its social media design if...",
        "Tus publicaciones se ven desordenadas, no hay una línea visual clara, cada pieza parece de una marca distinta, te cuesta comunicar promociones o sentís que tu perfil no transmite el nivel real de tu negocio.",
        "Your posts look messy, there is no clear visual line, each piece looks like it belongs to a different brand, it is hard to communicate promotions, or you feel your profile does not reflect the real level of your business.",
      ),
      paragraph(
        "También conviene contratar diseño cuando estás por lanzar un nuevo servicio, ordenar la comunicación mensual, profesionalizar tu marca, crear campañas o preparar contenido para vender mejor.",
        "It also makes sense to hire design when you are about to launch a new service, organize monthly communication, professionalize your brand, create campaigns, or prepare content to sell better.",
      ),

      heading(
        "Qué debería tener un buen diseño para redes sociales",
        "What good social media design should have",
      ),
      paragraph(
        "Un buen diseño para redes no depende solo de una imagen atractiva. Necesita criterio visual, jerarquía, consistencia y adaptación al formato donde se va a publicar.",
        "Good social media design does not depend only on an attractive image. It needs visual judgment, hierarchy, consistency, and adaptation to the format where it will be published.",
      ),

      subheading("Identidad visual clara", "Clear visual identity"),
      paragraph(
        "La marca debería tener colores, tipografías, estilos gráficos y criterios de composición definidos. Esto permite que cada publicación se sienta parte del mismo sistema.",
        "The brand should have defined colors, fonts, graphic styles, and composition criteria. This allows every post to feel part of the same system.",
      ),

      subheading("Jerarquía de información", "Information hierarchy"),
      paragraph(
        "No todo puede tener el mismo peso. Un buen diseño define qué se lee primero, qué acompaña y qué acción se espera del usuario.",
        "Not everything can have the same weight. Good design defines what is read first, what supports it, and what action is expected from the user.",
      ),

      subheading("Adaptación a cada formato", "Adaptation to each format"),
      paragraph(
        "Una historia no se diseña igual que una placa de feed, una portada de reel o un carrusel. Cada formato tiene tiempos de lectura, proporciones y comportamientos distintos.",
        "A story is not designed the same way as a feed post, a reel cover, or a carousel. Each format has different reading times, proportions, and behaviors.",
      ),

      subheading("Mensaje concreto", "Specific message"),
      paragraph(
        "Una pieza visual debería comunicar una idea principal. Cuando una publicación intenta decir demasiadas cosas al mismo tiempo, pierde fuerza y se vuelve difícil de entender.",
        "A visual piece should communicate one main idea. When a post tries to say too many things at the same time, it loses strength and becomes harder to understand.",
      ),

      heading(
        "Errores comunes en el diseño para redes sociales",
        "Common mistakes in social media design",
      ),

      subheading(
        "Usar demasiados estilos al mismo tiempo",
        "Using too many styles at the same time",
      ),
      paragraph(
        "Cambiar colores, tipografías, fondos y estilos en cada publicación puede hacer que el perfil se vea desordenado. La variedad es útil, pero necesita una base visual coherente.",
        "Changing colors, fonts, backgrounds, and styles in every post can make the profile look messy. Variety is useful, but it needs a consistent visual base.",
      ),

      subheading(
        "Poner demasiado texto en una sola pieza",
        "Putting too much text in one piece",
      ),
      paragraph(
        "Las redes se consumen rápido. Si el usuario tiene que esforzarse demasiado para entender una publicación, probablemente pase de largo. El diseño debería simplificar, no complicar.",
        "Social media is consumed quickly. If the user has to make too much effort to understand a post, they will probably skip it. Design should simplify, not complicate.",
      ),

      subheading("Diseñar sin estrategia", "Designing without strategy"),
      paragraph(
        "Publicar por publicar puede mantener activo un perfil, pero no necesariamente construye marca. El diseño funciona mejor cuando responde a una estrategia de comunicación.",
        "Posting just for the sake of posting can keep a profile active, but it does not necessarily build a brand. Design works better when it responds to a communication strategy.",
      ),

      subheading(
        "Copiar tendencias sin adaptarlas",
        "Copying trends without adapting them",
      ),
      paragraph(
        "Las tendencias pueden servir como referencia, pero no todas encajan con todas las marcas. Una estética viral puede llamar la atención, pero si no representa al negocio, puede generar una percepción equivocada.",
        "Trends can be useful as references, but not all of them fit every brand. A viral aesthetic can catch attention, but if it does not represent the business, it can create the wrong perception.",
      ),

      heading(
        "Cómo trabajamos el diseño para redes sociales en Synttek",
        "How we work on social media design at Synttek",
      ),
      paragraph(
        "En Synttek diseñamos piezas visuales para redes sociales con una mirada estratégica. No buscamos solo que una publicación se vea bien, sino que ayude a comunicar mejor lo que la marca ofrece.",
        "At Synttek, we design visual pieces for social media with a strategic perspective. We do not only aim for a post to look good, but for it to help communicate better what the brand offers.",
      ),
      paragraph(
        "Podemos diseñar placas, historias, carruseles, portadas de reels, plantillas y sistemas visuales para que tu marca tenga una presencia más prolija, atractiva y alineada con sus objetivos comerciales.",
        "We can design feed posts, stories, carousels, reel covers, templates, and visual systems so your brand has a cleaner, more attractive presence aligned with its commercial goals.",
      ),
      quote(
        "El objetivo no es llenar el feed. El objetivo es construir una presencia visual que haga que tu marca se entienda, se recuerde y se perciba mejor.",
        "The goal is not to fill the feed. The goal is to build a visual presence that makes your brand easier to understand, remember, and perceive.",
      ),

      heading(
        "Diseño para redes sociales: una inversión en percepción",
        "Social media design: an investment in perception",
      ),
      paragraph(
        "Cada publicación comunica algo, incluso cuando no está bien diseñada. Puede comunicar profesionalismo, claridad y confianza; o puede comunicar improvisación, desorden y falta de criterio.",
        "Every post communicates something, even when it is not well designed. It can communicate professionalism, clarity, and trust; or it can communicate improvisation, disorder, and lack of judgment.",
      ),
      paragraph(
        "Por eso, invertir en diseño para redes sociales no es solo invertir en estética. Es invertir en cómo las personas perciben tu marca antes de escribirte, pedir un presupuesto o comprar.",
        "That is why investing in social media design is not only investing in aesthetics. It is investing in how people perceive your brand before messaging you, asking for a quote, or buying.",
      ),
      callout(
        "Próximo paso",
        "Next step",
        "Mejorá la presencia visual de tu marca",
        "Improve your brand's visual presence",
        "Si sentís que tus redes no reflejan el nivel real de tu negocio, podemos ayudarte a crear una línea visual más profesional, clara y consistente.",
        "If you feel your social media does not reflect the real level of your business, we can help you create a more professional, clear, and consistent visual line.",
      ),
    ],
  },
  {
    slug: "como-automatizar-consultas-whatsapp-negocio",
    category: "Automatización",
    image: automatizarWhatsapp,
    author: "nico",
    date: "2026-08-10",
    updatedAt: "2026-12-07",
    readingMinutes: 4,
    featured: false,
  },
  {
    slug: "que-es-una-landing-page",
    category: "Desarrollo",
    title: localizedText("Qué es una landing page", "What is a landing page"),
    titleAccent: localizedText(
      "y por qué convierte más que tu sitio web",
      "and why it converts better than your website",
    ),
    excerpt: localizedText(
      "Una landing page no es tu sitio web. Tiene un solo objetivo, un solo llamado a la acción y ninguna distracción. Así convierte más.",
      "A landing page is not your website. It has one goal, one call to action, and zero distractions. That's why it converts better.",
    ),
    dek: localizedText(
      "Si tenés un negocio y estás pagando publicidad, cada visita que no convierte es plata tirada. Acá te explicamos qué es una landing page, en qué se diferencia de un sitio web y cuándo usar cada una.",
      "If you're running paid ads and visitors aren't converting, you're burning money. Here's what a landing page is, how it differs from a website, and when to use each.",
    ),
    image: landingPage, // reemplazar con: landingPageImg
    author: "nico",
    date: "2026-08-12",
    readingMinutes: 6,
    featured: false,
    tags: [
      localizedText("Landing page", "Landing page"),
      localizedText("Desarrollo web", "Web development"),
      localizedText("Conversiones", "Conversions"),
      localizedText("Marketing digital", "Digital marketing"),
    ],
    body: [
      paragraph(
        "Tenés un negocio. Ponés plata en publicidad o en redes sociales. La gente llega a tu sitio web. Y después... nada. Se van sin hacer nada. Sin llamar, sin escribir, sin comprar.",
        "You have a business. You put money into ads or social media. People land on your website. And then... nothing. They leave without doing anything. No call, no message, no purchase.",
      ),
      paragraph(
        "El problema, casi siempre, no es la publicidad. Es el destino al que mandás a esas personas.",
        "The problem, almost always, isn't the ad. It's where you're sending those people.",
      ),
      heading(
        "Un sitio web y una landing page no son lo mismo",
        "A website and a landing page are not the same thing",
      ),
      paragraph(
        "Un sitio web es tu presencia completa en internet. Tiene páginas de servicios, galería, blog, sobre nosotros, contacto. Es para que quien ya te conoce te investigue, para que Google te encuentre, para que un cliente que te buscó por nombre sepa que existís.",
        "A website is your full online presence. It has service pages, gallery, blog, about us, contact. It's for people who already know you, for Google to find you, for someone who searched your name to confirm you exist.",
      ),
      paragraph(
        "Una landing page tiene un solo objetivo. Una sola acción que querés que haga el visitante. Y todo en esa página está diseñado para que esa acción ocurra.",
        "A landing page has a single goal. One action you want the visitor to take. And everything on that page is designed to make that action happen.",
      ),
      callout(
        "La diferencia clave",
        "The key difference",
        "Sitio web vs. landing page",
        "Website vs. landing page",
        "Un sitio web tiene menú, múltiples secciones, varios destinos posibles. Una landing page no tiene menú, no tiene distracciones, y todo lleva al mismo lugar: el botón de acción.",
        "A website has a menu, multiple sections, many possible paths. A landing page has no menu, no distractions, and everything leads to one place: the action button.",
      ),
      heading(
        "¿Cuándo necesitás una landing page?",
        "When do you need a landing page?",
      ),
      paragraph(
        "La regla es simple: cada vez que invertís en traer tráfico con un objetivo específico, necesitás una landing page. No tu sitio web completo.",
        "The rule is simple: whenever you invest in driving traffic with a specific goal, you need a landing page. Not your full website.",
      ),
      subheading("Publicidad en Google o Meta", "Google or Meta ads"),
      paragraph(
        'Si alguien hace clic en un anuncio que dice "Instalación de aire acondicionado en Córdoba" y llega a la página de inicio de tu empresa, ya perdiste. No sabe qué hacer. Ve opciones. Se va.',
        "If someone clicks an ad that says \"Air conditioning installation in Córdoba\" and lands on your company homepage, you've already lost them. They don't know what to do. They see options. They leave.",
      ),
      paragraph(
        "Si llega a una página que dice exactamente eso, muestra el precio, explica cómo funciona el servicio y tiene un botón de WhatsApp: convertís.",
        "If they land on a page that says exactly that, shows the price, explains how the service works, and has a WhatsApp button: you convert.",
      ),
      subheading("Promociones o lanzamientos", "Promotions or launches"),
      paragraph(
        "Estás lanzando un producto nuevo o tenés una promo por tiempo limitado. No querés que el visitante se pierda navegando tu sitio. Querés que haga una sola cosa: aprovechar la promo.",
        "You're launching a new product or running a time-limited promo. You don't want the visitor wandering around your site. You want them to do one thing: take the offer.",
      ),
      subheading("Formularios de captura de leads", "Lead capture forms"),
      paragraph(
        "Ofrecés algo a cambio de datos de contacto: una consulta gratis, un presupuesto, un PDF. Una landing page con ese único objetivo convierte mucho más que un formulario enterrado en tu sitio web.",
        "You offer something in exchange for contact info: a free consultation, a quote, a PDF. A landing page with that single goal converts far better than a form buried somewhere on your website.",
      ),
      heading(
        "Qué tiene que tener una landing page para convertir",
        "What a high-converting landing page needs",
      ),
      paragraph(
        "No alcanza con quitar el menú. Una landing page bien hecha tiene elementos específicos, en un orden específico, con un propósito claro.",
        "Removing the menu isn't enough. A well-built landing page has specific elements, in a specific order, with a clear purpose.",
      ),
      subheading(
        "1. Un titular que habla del resultado, no del servicio",
        "1. A headline that speaks to the result, not the service",
      ),
      paragraph(
        '"Diseño web profesional" no le dice nada a nadie. "Conseguí más clientes con una web que trabaja mientras vos dormís" le habla directamente a quien tiene ese problema.',
        '"Professional web design" means nothing to anyone. "Get more clients with a website that works while you sleep" speaks directly to the person who has that problem.',
      ),
      subheading(
        "2. Un subtítulo que explica cómo",
        "2. A subtitle that explains how",
      ),
      paragraph(
        "El titular captura la atención. El subtítulo dice quién sos y qué hacés. Es el momento de ser específico: servicio, zona geográfica, para quién.",
        "The headline grabs attention. The subtitle says who you are and what you do. That's when you get specific: service, location, target audience.",
      ),
      subheading("3. Prueba social visible", "3. Visible social proof"),
      paragraph(
        "Reseñas de clientes, casos de éxito, logos de marcas con las que trabajaste. Las personas no le creen a lo que una empresa dice de sí misma. Le creen a lo que dicen otros.",
        "Client reviews, case studies, logos of brands you've worked with. People don't believe what a company says about itself. They believe what others say.",
      ),
      subheading(
        "4. Un llamado a la acción claro y único",
        "4. One clear and singular call to action",
      ),
      paragraph(
        'Un solo botón. Una sola acción. "Pedí tu presupuesto", "Escribinos por WhatsApp", "Reservá tu lugar". No des opciones: guiá.',
        'One button. One action. "Request your quote", "Message us on WhatsApp", "Reserve your spot". Don\'t give options: lead.',
      ),
      subheading("5. Sin menú de navegación", "5. No navigation menu"),
      paragraph(
        "El menú es una invitación a irse. En una landing page, cada salida que no sea la acción deseada es una conversión perdida. Eliminarlo es un cambio que impacta directamente en los resultados.",
        "A menu is an invitation to leave. In a landing page, every exit that isn't the desired action is a lost conversion. Removing it directly impacts results.",
      ),
      heading(
        "Landing page vs. sitio web: no son excluyentes",
        "Landing page vs. website: they're not mutually exclusive",
      ),
      paragraph(
        "No se trata de elegir uno o el otro. Un negocio serio necesita las dos cosas.",
        "It's not about choosing one or the other. A serious business needs both.",
      ),
      paragraph(
        "El sitio web construye autoridad, posiciona en Google, da contexto a quien te busca directamente. La landing page convierte el tráfico pagado y las campañas específicas.",
        "The website builds authority, ranks on Google, gives context to people who search you directly. The landing page converts paid traffic and specific campaigns.",
      ),
      paragraph(
        "La combinación ideal es: un sitio web sólido como base, y landing pages puntuales para cada campaña o servicio que querés destacar.",
        "The ideal combination is: a solid website as your foundation, and targeted landing pages for each campaign or service you want to push.",
      ),
      quote(
        "Una landing page bien hecha no es un gasto. Es el lugar donde tu inversión en publicidad finalmente se convierte en clientes.",
        "A well-built landing page isn't an expense. It's where your advertising investment finally turns into clients.",
      ),
      heading(
        "¿Cuánto tarda en hacerse una landing page?",
        "How long does a landing page take?",
      ),
      paragraph(
        "En Synttek entregamos landing pages en 7 a 14 días hábiles, dependiendo de la complejidad y si el cliente ya tiene el copy y las imágenes. El proceso incluye diseño, desarrollo, integración de formularios o WhatsApp, y optimización para móviles y velocidad.",
        "At Synttek we deliver landing pages in 7 to 14 business days, depending on complexity and whether the client already has copy and images. The process includes design, development, form or WhatsApp integration, and mobile and speed optimization.",
      ),
      paragraph(
        "Si venís con publicidad activa y tu sitio actual no está convirtiendo, ese es el primer problema que hay que resolver.",
        "If you're running active ads and your current site isn't converting, that's the first problem to solve.",
      ),
      callout(
        "¿Necesitás una landing page?",
        "Do you need a landing page?",
        "Hablemos",
        "Let's talk",
        "Contanos de tu negocio y te decimos si lo que necesitás es una landing page, un sitio web completo o las dos cosas. Sin compromiso.",
        "Tell us about your business and we'll tell you whether you need a landing page, a full website, or both. No strings attached.",
      ),
    ],
  },

  // ─────────────────────────────────────────────
  // POST 2 — "Agente de IA para negocios Argentina"
  // ─────────────────────────────────────────────
  {
    slug: "agente-ia-para-negocios-argentina",
    category: "Automatización",
    image: agenteIA,
    author: "nico",
    date: "2026-08-12",
    updatedAt: "2026-12-07",
    readingMinutes: 4,
    featured: false,
  },
];

const getLocalizedField = (value, locale = DEFAULT_LOCALE) => {
  if (
    value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    ("es" in value || "en" in value)
  ) {
    return value[locale] ?? value[DEFAULT_LOCALE];
  }

  return value;
};

const localizeBlock = (block, locale) => {
  switch (block.type) {
    case "heading":
    case "subheading":
    case "paragraph":
      return { ...block, text: getLocalizedField(block.text, locale) };
    case "quote":
      return { ...block, text: getLocalizedField(block.text, locale) };
    case "code":
      return { ...block, code: getLocalizedField(block.code, locale) };
    case "callout":
      return {
        ...block,
        eyebrow: getLocalizedField(block.eyebrow, locale),
        title: getLocalizedField(block.title, locale),
        text: getLocalizedField(block.text, locale),
      };
    case "colorSwatches":
      return {
        ...block,
        items: block.items.map((item) => ({
          ...item,
          label: getLocalizedField(item.label, locale),
        })),
      };
    case "serviceLink":
      return {
        ...block,
        label: getLocalizedField(block.label, locale),
      };
    case "image":
      return {
        ...block,
        caption: block.caption
          ? getLocalizedField(block.caption, locale)
          : undefined,
        alt: block.alt ? getLocalizedField(block.alt, locale) : undefined,
      };
    default:
      return block;
  }
};

const localizePost = (post, locale = DEFAULT_LOCALE) => ({
  ...post,
  title: getLocalizedField(post.title, locale),
  titleAccent: post.titleAccent
    ? getLocalizedField(post.titleAccent, locale)
    : undefined,
  excerpt: getLocalizedField(post.excerpt, locale),
  dek: post.dek ? getLocalizedField(post.dek, locale) : undefined,
  tags: (post.tags || []).map((tag) => getLocalizedField(tag, locale)),
  authorRoleOverride: post.authorRoleOverride
    ? getLocalizedField(post.authorRoleOverride, locale)
    : undefined,
  body: (post.body || []).map((block) => localizeBlock(block, locale)),
  author: {
    key: post.author,
    name: AUTHORS[post.author].name,
    role: getLocalizedField(AUTHORS[post.author].role, locale),
    bio: getLocalizedField(AUTHORS[post.author].bio, locale),
    image: AUTHORS[post.author].image,
    url: AUTHORS[post.author].url,
    sameAs: AUTHORS[post.author].sameAs,
  },
  ...editorial[locale]?.posts[post.slug],
});

export const blogPosts = postEntries;

export const getBlogPosts = (locale = DEFAULT_LOCALE) =>
  postEntries.map((post) => localizePost(post, locale));

export const getFeaturedBlogPost = (locale = DEFAULT_LOCALE) =>
  getBlogPosts(locale).find((post) => post.featured);

export const getBlogPostBySlug = (slug, locale = DEFAULT_LOCALE) => {
  const post = postEntries.find((entry) => entry.slug === slug);

  return post ? localizePost(post, locale) : undefined;
};

export const getRelatedBlogPosts = (
  slug,
  locale = DEFAULT_LOCALE,
  limit = 2,
) => {
  const all = getBlogPosts(locale);
  const current = all.find((post) => post.slug === slug);

  if (!current) {
    return [];
  }

  const sameCategory = all.filter(
    (post) => post.slug !== slug && post.category === current.category,
  );
  const others = all.filter(
    (post) => post.slug !== slug && post.category !== current.category,
  );

  return [...sameCategory, ...others].slice(0, limit);
};
